// ===== КЭШТЕУ ЖҮЙЕСІ =====
class CacheManager {
    constructor() {
        this.cacheName = 'db-auto-cache-v1';
        this.imageCache = new Map();
        this.init();
    }

    init() {
        // Кэш өлшемін тексеру
        this.checkCacheSize();
        
        // Суреттерді кэштеу
        this.cacheImages();
        
        // API жауаптарын кэштеу
        this.cacheAPIResponses();
        
        // Ескі кэшті тазалау
        this.cleanOldCache();
    }

    async cacheImages() {
        const images = document.querySelectorAll('img');
        const cache = await caches.open(this.cacheName);
        
        images.forEach(async (img) => {
            if (img.src && !img.src.startsWith('data:')) {
                try {
                    // Суретті кэшке салу
                    const response = await fetch(img.src, { mode: 'no-cors' });
                    if (response.ok) {
                        cache.put(img.src, response.clone());
                        
                        // Memory cache
                        const blob = await response.blob();
                        const url = URL.createObjectURL(blob);
                        this.imageCache.set(img.src, url);
                        
                        // Кэштен көрсету
                        if (!navigator.onLine) {
                            img.src = url;
                        }
                    }
                } catch (error) {
                    console.log('Сурет кэштеу қатесі:', error);
                }
            }
        });

        // Intersection Observer арқылы кэштеу
        this.lazyLoadWithCache();
    }

    lazyLoadWithCache() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.dataset.src || img.src;
                    
                    if (this.imageCache.has(src)) {
                        img.src = this.imageCache.get(src);
                    } else {
                        this.cacheImage(src).then(cachedUrl => {
                            if (cachedUrl) {
                                img.src = cachedUrl;
                            }
                        });
                    }
                    
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    async cacheImage(url) {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const cachedUrl = URL.createObjectURL(blob);
            this.imageCache.set(url, cachedUrl);
            
            // Кэшке сақтау
            const cache = await caches.open(this.cacheName);
            cache.put(url, response.clone());
            
            return cachedUrl;
        } catch (error) {
            console.error('Сурет кэштеу қатесі:', error);
            return null;
        }
    }

    async cacheAPIResponses() {
        // API жауаптарын кэштеу
        const apiUrls = [
            '/api/cars',
            '/api/prices',
            '/api/exchange-rates'
        ];

        const cache = await caches.open(this.cacheName);
        
        apiUrls.forEach(async (url) => {
            try {
                const response = await fetch(url);
                if (response.ok) {
                    cache.put(url, response.clone());
                    
                    // Жауапты IndexedDB-ге сақтау
                    const data = await response.json();
                    this.saveToIndexedDB(url, data);
                }
            } catch (error) {
                console.log('API кэштеу қатесі:', error);
            }
        });
    }

    async saveToIndexedDB(key, data) {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('DBAutoCache', 1);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                const db = request.result;
                const transaction = db.transaction(['cache'], 'readwrite');
                const store = transaction.objectStore('cache');
                store.put({ key, data, timestamp: Date.now() });
                resolve();
            };
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('cache')) {
                    db.createObjectStore('cache', { keyPath: 'key' });
                }
            };
        });
    }

    async getFromIndexedDB(key) {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('DBAutoCache', 1);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                const db = request.result;
                const transaction = db.transaction(['cache'], 'readonly');
                const store = transaction.objectStore('cache');
                const getRequest = store.get(key);
                
                getRequest.onsuccess = () => {
                    const data = getRequest.result;
                    if (data && Date.now() - data.timestamp < 3600000) { // 1 сағат
                        resolve(data.data);
                    } else {
                        resolve(null);
                    }
                };
                
                getRequest.onerror = () => reject(getRequest.error);
            };
        });
    }

    async checkCacheSize() {
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            const estimate = await navigator.storage.estimate();
            const usedMB = (estimate.usage / 1024 / 1024).toFixed(2);
            const quotaMB = (estimate.quota / 1024 / 1024).toFixed(2);
            
            console.log(`Кэш: ${usedMB}MB / ${quotaMB}MB`);
            
            if (estimate.usage / estimate.quota > 0.8) {
                this.cleanCache();
            }
        }
    }

    async cleanCache() {
        // Ескі кэшті тазалау
        const cache = await caches.open(this.cacheName);
        const keys = await cache.keys();
        
        const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        
        for (const request of keys) {
            const response = await cache.match(request);
            const date = response.headers.get('date');
            
            if (date) {
                const cacheDate = new Date(date).getTime();
                if (cacheDate < oneWeekAgo) {
                    cache.delete(request);
                }
            }
        }

        // IndexedDB тазалау
        const db = await this.openIndexedDB();
        const transaction = db.transaction(['cache'], 'readwrite');
        const store = transaction.objectStore('cache');
        
        const cursor = store.openCursor();
        cursor.onsuccess = (event) => {
            const cursor = event.target.result;
            if (cursor) {
                if (Date.now() - cursor.value.timestamp > 7 * 24 * 60 * 60 * 1000) {
                    cursor.delete();
                }
                cursor.continue();
            }
        };
    }

    async cleanOldCache() {
        // Ескі кэш нұсқаларын тазалау
        const cacheNames = await caches.keys();
        const oldCaches = cacheNames.filter(name => name !== this.cacheName);
        
        await Promise.all(oldCaches.map(name => caches.delete(name)));
    }

    async getCachedData(url) {
        // Алдымен IndexedDB-ден іздеу
        const indexedData = await this.getFromIndexedDB(url);
        if (indexedData) {
            return indexedData;
        }

        // Сосын Cache API-дан іздеу
        const cache = await caches.open(this.cacheName);
        const response = await cache.match(url);
        
        if (response) {
            return response.json();
        }

        return null;
    }

    preloadNextPage(url) {
        // Келесі бетті алдын ала жүктеу
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }

    preloadCriticalResources() {
        // Маңызды ресурстарды алдын ала жүктеу
        const resources = [
            '/css/styles.css',
            '/css/dark-mode.css',
            '/js/main.js',
            '/manifest.json'
        ];

        resources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = resource.endsWith('.css') ? 'style' : 'script';
            link.href = resource;
            document.head.appendChild(link);
        });
    }
}

// Кэш менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.cacheManager = new CacheManager();
});