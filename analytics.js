// ===== АНАЛИТИКА =====
class AnalyticsManager {
    constructor() {
        this.data = {
            pageViews: {},
            carViews: {},
            searches: [],
            comparisons: [],
            whatsappClicks: 0,
            chatMessages: 0
        };
        this.init();
    }

    init() {
        // Google Analytics
        this.initGoogleAnalytics();
        
        // Яндекс Метрика
        this.initYandexMetrica();
        
        // Пайдаланушы әрекеттерін қадағалау
        this.trackUserBehavior();
        
        // Беттен кетуді қадағалау
        this.trackPageExit();
        
        // Деректерді жіберу
        this.sendAnalyticsData();
    }

    initGoogleAnalytics() {
        // Google Analytics 4
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX'); // Сіздің GA ID
        
        // Бет қаралымдарын тіркеу
        gtag('event', 'page_view', {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname
        });
    }

    initYandexMetrica() {
        // Яндекс Метрика
        (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
        (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

        ym(XXXXXXXX, "init", { // Сіздің Yandex Metrica ID
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true
        });
    }

    trackUserBehavior() {
        // Машина қаралымдары
        document.addEventListener('click', (e) => {
            const carCard = e.target.closest('.car-card');
            if (carCard) {
                const carName = carCard.querySelector('h3')?.textContent;
                if (carName) {
                    this.trackCarView(carName);
                }
            }
        });

        // Іздеу
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keyup', debounce((e) => {
                if (e.target.value.length > 2) {
                    this.trackSearch(e.target.value);
                }
            }, 500));
        }

        // Салыстыру
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-compare')) {
                this.trackComparison();
            }
        });

        // WhatsApp
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-whatsapp')) {
                this.trackWhatsApp();
            }
        });

        // Чат
        const sendBtn = document.getElementById('sendBtn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                this.trackChat();
            });
        }

        // Скролл тереңдігі
        this.trackScrollDepth();
        
        // Уақыт
        this.trackTimeOnPage();
    }

    trackCarView(carName) {
        this.data.carViews[carName] = (this.data.carViews[carName] || 0) + 1;
        
        // Google Analytics
        gtag('event', 'view_car', {
            car_name: carName,
            page: window.location.pathname
        });

        // Яндекс Метрика
        ym(XXXXXXXX, 'reachGoal', 'view_car', {
            car_name: carName
        });

        // Жиі қаралатын машиналарды сақтау
        this.savePopularCars();
    }

    trackSearch(query) {
        this.data.searches.push({
            query: query,
            timestamp: new Date().toISOString()
        });

        gtag('event', 'search', {
            search_term: query
        });

        ym(XXXXXXXX, 'reachGoal', 'search', {
            search_term: query
        });
    }

    trackComparison() {
        this.data.comparisons.push({
            timestamp: new Date().toISOString()
        });

        gtag('event', 'compare_cars');
        ym(XXXXXXXX, 'reachGoal', 'compare_cars');
    }

    trackWhatsApp() {
        this.data.whatsappClicks++;
        
        gtag('event', 'whatsapp_click');
        ym(XXXXXXXX, 'reachGoal', 'whatsapp_click');
    }

    trackChat() {
        this.data.chatMessages++;
        
        gtag('event', 'chat_message');
        ym(XXXXXXXX, 'reachGoal', 'chat_message');
    }

    trackScrollDepth() {
        const depths = [25, 50, 75, 100];
        const sent = new Set();

        window.addEventListener('scroll', debounce(() => {
            const scrollPercent = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
            
            depths.forEach(depth => {
                if (scrollPercent >= depth && !sent.has(depth)) {
                    sent.add(depth);
                    
                    gtag('event', 'scroll_depth', {
                        depth: depth + '%'
                    });
                    
                    ym(XXXXXXXX, 'reachGoal', 'scroll_depth', {
                        depth: depth + '%'
                    });
                }
            });
        }, 200));
    }

    trackTimeOnPage() {
        const startTime = Date.now();
        
        window.addEventListener('beforeunload', () => {
            const timeSpent = Math.round((Date.now() - startTime) / 1000);
            
            gtag('event', 'time_on_page', {
                seconds: timeSpent
            });
            
            // Деректерді сақтау
            const sessionData = {
                timeSpent: timeSpent,
                pageViews: Object.keys(this.data.pageViews).length,
                carViews: Object.keys(this.data.carViews).length,
                timestamp: new Date().toISOString()
            };
            
            this.saveSessionData(sessionData);
        });
    }

    trackPageExit() {
        // Тышқанды жоғары шығарғанда
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY < 0) {
                gtag('event', 'page_exit');
                ym(XXXXXXXX, 'reachGoal', 'page_exit');
            }
        });
    }

    savePopularCars() {
        // Ең танымал 5 машина
        const popularCars = Object.entries(this.data.carViews)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, views]) => ({ name, views }));
        
        localStorage.setItem('popularCars', JSON.stringify(popularCars));
        
        // Популярлы машиналарды көрсету
        this.displayPopularCars(popularCars);
    }

    displayPopularCars(cars) {
        const container = document.querySelector('.popular-cars');
        if (!container && cars.length > 0) {
            const popularSection = document.createElement('div');
            popularSection.className = 'popular-cars-section';
            popularSection.innerHTML = `
                <h4><i class="fas fa-fire text-danger"></i> Ең танымал машиналар</h4>
                <div class="popular-cars-grid">
                    ${cars.map(car => `
                        <div class="popular-car-item">
                            <span class="car-name">${car.name}</span>
                            <span class="car-views">${car.views} қаралым</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            document.querySelector('.cars-gallery')?.appendChild(popularSection);
        }
    }

    saveSessionData(sessionData) {
        const sessions = JSON.parse(localStorage.getItem('sessions') || '[]');
        sessions.push(sessionData);
        
        // Соңғы 30 сессияны сақтау
        if (sessions.length > 30) {
            sessions.shift();
        }
        
        localStorage.setItem('sessions', JSON.stringify(sessions));
    }

    sendAnalyticsData() {
        // Әр 5 минут сайын деректерді жіберу
        setInterval(() => {
            if (navigator.onLine) {
                const data = {
                    pageViews: this.data.pageViews,
                    carViews: this.data.carViews,
                    searches: this.data.searches.slice(-10),
                    comparisons: this.data.comparisons.length,
                    whatsappClicks: this.data.whatsappClicks,
                    chatMessages: this.data.chatMessages,
                    timestamp: new Date().toISOString()
                };

                // Серверге жіберу
                fetch('/api/analytics', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                }).catch(error => console.error('Аналитика жіберу қатесі:', error));
            }
        }, 300000); // 5 минут
    }
}

// Debounce функциясы
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Аналитика менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.analyticsManager = new AnalyticsManager();
});