// ===== PUSH ХАБАРЛАНДЫРУ =====
class PushNotificationManager {
    constructor() {
        this.vapidPublicKey = 'YOUR_VAPID_PUBLIC_KEY';
        this.init();
    }

    init() {
        // Рұқсат сұрау
        this.requestPermission();
        
        // Push хабарландыруларды тіркеу
        this.subscribeToPush();
        
        // Байланысты басқару
        this.handlePushEvents();
    }

    async requestPermission() {
        if (!('Notification' in window)) {
            console.log('Браузер хабарландыруды қолдамайды');
            return;
        }

        if (Notification.permission === 'default') {
            // Хабарландыру батырмасын қосу
            this.addNotificationButton();
        }

        if (Notification.permission === 'granted') {
            this.subscribeToPush();
        }
    }

    addNotificationButton() {
        const btn = document.createElement('button');
        btn.id = 'notification-permission';
        btn.className = 'btn-notification';
        btn.innerHTML = '<i class="fas fa-bell"></i> Хабарландыруларды қосу';
        btn.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: linear-gradient(135deg, #e63946, #ff4d5a);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(229,57,70,0.4);
            z-index: 9999;
            animation: bounce 2s infinite;
        `;

        btn.addEventListener('click', async () => {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                btn.remove();
                this.subscribeToPush();
                this.showNotification('Рахмет! Хабарландырулар қосылды ✅');
            }
        });

        document.body.appendChild(btn);

        // 10 секундтан кейін автоматты түрде жасыру
        setTimeout(() => {
            if (btn.parentNode) {
                btn.style.opacity = '0';
                setTimeout(() => btn.remove(), 1000);
            }
        }, 10000);
    }

    async subscribeToPush() {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
            console.log('Push хабарландыру қолданылмайды');
            return;
        }

        try {
            const registration = await navigator.serviceWorker.ready;
            
            // Қолданыстағы жазылымды тексеру
            const subscription = await registration.pushManager.getSubscription();
            
            if (!subscription) {
                // Жаңа жазылым
                const newSubscription = await registration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: this.urlBase64ToUint8Array(this.vapidPublicKey)
                });

                // Серверге жазылымды жіберу
                await this.sendSubscriptionToServer(newSubscription);
            }
        } catch (error) {
            console.error('Push жазылым қатесі:', error);
        }
    }

    async sendSubscriptionToServer(subscription) {
        try {
            const response = await fetch('/api/push/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    subscription: subscription,
                    userAgent: navigator.userAgent,
                    language: navigator.language,
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                console.log('Жазылым серверге жіберілді');
                
                // Қош келдіңіз хабарландыруы
                this.showWelcomeNotification();
            }
        } catch (error) {
            console.error('Жазылымды жіберу қатесі:', error);
        }
    }

    handlePushEvents() {
        // Push хабарландыру келгенде
        navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'PUSH_RECEIVED') {
                this.showInAppNotification(event.data.payload);
            }
        });

        // Push хабарландыру басылғанда
        navigator.serviceWorker.addEventListener('notificationclick', (event) => {
            event.notification.close();
            
            if (event.action === 'open') {
                clients.openWindow(event.notification.data.url);
            } else if (event.action === 'close') {
                // Ештеңе істемеу
            }
        });
    }

    showWelcomeNotification() {
        if (Notification.permission === 'granted') {
            new Notification('DB Auto Salon', {
                body: 'Қош келдіңіз! Енді сіз жаңа машиналар мен жеңілдіктер туралы хабарландыру аласыз',
                icon: '/icons/icon-192.png',
                badge: '/icons/icon-192.png',
                tag: 'welcome',
                renotify: true,
                requireInteraction: true,
                actions: [
                    { action: 'open', title: 'Каталогты ашу' },
                    { action: 'close', title: 'Жабу' }
                ]
            });
        }
    }

    showNotification(message, type = 'info') {
        if (Notification.permission === 'granted') {
            new Notification('DB Auto', {
                body: message,
                icon: '/icons/icon-192.png',
                badge: '/icons/icon-192.png'
            });
        }
    }

    showInAppNotification(payload) {
        const notification = document.createElement('div');
        notification.className = 'in-app-notification';
        notification.innerHTML = `
            <div class="notification-content ${payload.type || 'info'}">
                <div class="notification-icon">
                    <i class="fas ${this.getIconForType(payload.type)}"></i>
                </div>
                <div class="notification-body">
                    <h5>${payload.title || 'Жаңалық'}</h5>
                    <p>${payload.message}</p>
                </div>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: var(--dark-card);
            color: var(--text);
            padding: 20px;
            border-radius: 15px;
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            border-left: 4px solid var(--accent);
            min-width: 300px;
        `;

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        document.body.appendChild(notification);

        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 10000);
    }

    getIconForType(type) {
        switch(type) {
            case 'success': return 'fa-check-circle';
            case 'warning': return 'fa-exclamation-triangle';
            case 'danger': return 'fa-times-circle';
            default: return 'fa-info-circle';
        }
    }

    // VAPID ключін конвертациялау
    urlBase64ToUint8Array(base64String) {
        const padding = '='.repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding)
            .replace(/\-/g, '+')
            .replace(/_/g, '/');

        const rawData = window.atob(base64);
        const outputArray = new Uint8Array(rawData.length);

        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
        }
        return outputArray;
    }

    // Жаңа машина қосылғанда хабарландыру
    async notifyNewCar(car) {
        if (Notification.permission !== 'granted') return;

        const subscribers = await this.getSubscribers();
        
        for (const subscriber of subscribers) {
            try {
                await fetch('/api/push/send', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        subscriber: subscriber,
                        notification: {
                            title: '🚗 Жаңа машина!',
                            body: `${car.name} - $${car.price}`,
                            icon: car.image,
                            data: { url: `/car.html?id=${car.id}` }
                        }
                    })
                });
            } catch (error) {
                console.error('Push жіберу қатесі:', error);
            }
        }
    }

    // Жеңілдік туралы хабарландыру
    async notifyDiscount(discount) {
        if (Notification.permission !== 'granted') return;

        new Notification('🔥 Жеңілдік!', {
            body: `${discount.car} - ${discount.percent}% жеңілдік`,
            icon: '/icons/icon-192.png',
            badge: '/icons/icon-192.png',
            tag: 'discount',
            actions: [
                { action: 'open', title: 'Көру' }
            ]
        });
    }

    async getSubscribers() {
        // Серверден жазылушыларды алу
        try {
            const response = await fetch('/api/push/subscribers');
            return await response.json();
        } catch (error) {
            console.error('Жазылушыларды алу қатесі:', error);
            return [];
        }
    }
}

// Push менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.pushManager = new PushNotificationManager();
});