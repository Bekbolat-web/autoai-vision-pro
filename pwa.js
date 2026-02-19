// ===== PWA (PROGRESSIVE WEB APP) =====
class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.init();
    }

    init() {
        // Service Worker тіркеу
        this.registerServiceWorker();
        
        // Орнату батырмасын қосу
        this.addInstallButton();
        
        // Офлайн режимді қадағалау
        this.watchOnlineStatus();
        
        // Кэшті басқару
        this.cacheManager();
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/service-worker.js')
                    .then(registration => {
                        console.log('ServiceWorker тіркелді:', registration.scope);
                        
                        // Жаңартуларды тексеру
                        registration.addEventListener('updatefound', () => {
                            const newWorker = registration.installing;
                            newWorker.addEventListener('statechange', () => {
                                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                    this.showUpdateNotification();
                                }
                            });
                        });
                    })
                    .catch(error => {
                        console.log('ServiceWorker тіркелмеді:', error);
                    });
            });
        }
    }

    addInstallButton() {
        // Орнату батырмасын жасау
        const installBtn = document.createElement('button');
        installBtn.id = 'install-pwa';
        installBtn.className = 'btn-install-pwa';
        installBtn.innerHTML = '<i class="fas fa-download"></i> Қосымшаны орнату';
        installBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #e63946, #ff4d5a);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(229,57,70,0.4);
            z-index: 9999;
            display: none;
            transition: all 0.3s ease;
        `;

        document.body.appendChild(installBtn);

        // BeforeInstallPrompt событиесін тыңдау
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            installBtn.style.display = 'block';
        });

        // Орнату батырмасына событие қосу
        installBtn.addEventListener('click', () => {
            this.installPWA(installBtn);
        });

        // Орнату аяқталғанда
        window.addEventListener('appinstalled', () => {
            installBtn.style.display = 'none';
            this.deferredPrompt = null;
            this.showNotification('Қосымша сәтті орнатылды! 🎉', 'success');
        });
    }

    installPWA(btn) {
        if (!this.deferredPrompt) return;

        btn.style.display = 'none';
        this.deferredPrompt.prompt();

        this.deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Қосымша орнатылды');
            } else {
                btn.style.display = 'block';
            }
            this.deferredPrompt = null;
        });
    }

    watchOnlineStatus() {
        window.addEventListener('online', () => {
            this.showNotification('Интернет қосылды! 🌐', 'success');
            this.syncOfflineData();
        });

        window.addEventListener('offline', () => {
            this.showNotification('Офлайн режим - кэштелген деректер көрсетілуде', 'warning');
            this.showOfflineIndicator();
        });
    }

    showOfflineIndicator() {
        let indicator = document.getElementById('offline-indicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.id = 'offline-indicator';
            indicator.innerHTML = '<i class="fas fa-wifi-slash"></i> Офлайн режим';
            indicator.style.cssText = `
                position: fixed;
                top: 80px;
                right: 20px;
                background: #ff9800;
                color: white;
                padding: 10px 20px;
                border-radius: 30px;
                font-weight: 500;
                z-index: 9998;
                box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            `;
            document.body.appendChild(indicator);
        }
    }

    cacheManager() {
        // Кэш өлшемін тексеру
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            navigator.storage.estimate().then(({ usage, quota }) => {
                const percentUsed = (usage / quota) * 100;
                console.log(`Кэш пайдалану: ${percentUsed.toFixed(2)}%`);
                
                if (percentUsed > 80) {
                    this.showNotification('Кэш толып қалды, тазалау керек', 'warning');
                }
            });
        }
    }

    syncOfflineData() {
        // Офлайн кезінде жиналған деректерді синхрондау
        const offlineData = JSON.parse(localStorage.getItem('offlineData') || '[]');
        
        if (offlineData.length > 0) {
            this.showNotification('Деректер синхрондалуда...', 'info');
            
            // Деректерді серверге жіберу
            fetch('/api/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(offlineData)
            })
            .then(response => response.json())
            .then(data => {
                localStorage.removeItem('offlineData');
                this.showNotification('Деректер синхрондалды! ✅', 'success');
            })
            .catch(error => {
                console.error('Синхрондау қатесі:', error);
            });
        }
    }

    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
            <div class="update-content">
                <i class="fas fa-sync-alt fa-spin"></i>
                <p>Жаңа нұсқа бар!</p>
                <button onclick="location.reload()" class="btn-update">
                    Жаңарту <i class="fas fa-arrow-right"></i>
                </button>
                <button onclick="this.parentElement.parentElement.remove()" class="btn-close-update">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: var(--dark-card);
            color: var(--text);
            padding: 15px 25px;
            border-radius: 15px;
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            border-left: 4px solid var(--accent);
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 10000);
    }

    showNotification(message, type = 'info') {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('DB Auto', {
                body: message,
                icon: '/icons/icon-192.png',
                badge: '/icons/icon-192.png'
            });
        }
    }
}

// PWA менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.pwaManager = new PWAManager();
});