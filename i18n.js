// ===== КӨП ТІЛДІЛІК (i18n) =====
class I18nManager {
    constructor() {
        this.currentLocale = localStorage.getItem('locale') || this.getBrowserLanguage() || 'kk';
        this.translations = {};
        this.init();
    }

    init() {
        // Тіл файлын жүктеу
        this.loadTranslations();
        
        // Тіл ауыстыру батырмасын қосу
        this.addLanguageSwitcher();
        
        // Беттегі мәтіндерді аудару
        this.translatePage();
        
        // Тіл өзгергенін бақылау
        this.watchLanguageChange();
    }

    getBrowserLanguage() {
        const lang = navigator.language.split('-')[0];
        const supported = ['kk', 'ru', 'en'];
        return supported.includes(lang) ? lang : 'kk';
    }

    async loadTranslations() {
        try {
            const response = await fetch(`/locales/${this.currentLocale}.json`);
            this.translations = await response.json();
            
            // Кэшке сақтау
            localStorage.setItem(`translations_${this.currentLocale}`, JSON.stringify({
                data: this.translations,
                timestamp: Date.now()
            }));
        } catch (error) {
            console.error('Тіл файлын жүктеу қатесі:', error);
            
            // Кэштен оқу
            const cached = localStorage.getItem(`translations_${this.currentLocale}`);
            if (cached) {
                const { data } = JSON.parse(cached);
                this.translations = data;
            }
        }
    }

    addLanguageSwitcher() {
        const header = document.querySelector('#header .container');
        if (!header) return;

        const switcher = document.createElement('div');
        switcher.className = 'language-switcher';
        switcher.innerHTML = `
            <button class="lang-btn ${this.currentLocale === 'kk' ? 'active' : ''}" data-lang="kk">
                <span>Қаз</span>
            </button>
            <button class="lang-btn ${this.currentLocale === 'ru' ? 'active' : ''}" data-lang="ru">
                <span>Рус</span>
            </button>
            <button class="lang-btn ${this.currentLocale === 'en' ? 'active' : ''}" data-lang="en">
                <span>Eng</span>
            </button>
        `;

        switcher.style.cssText = `
            display: flex;
            gap: 5px;
            margin-left: 15px;
        `;

        switcher.querySelectorAll('.lang-btn').forEach(btn => {
            btn.style.cssText = `
                background: transparent;
                border: 2px solid var(--accent);
                color: var(--text);
                padding: 5px 10px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            `;

            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                this.setLanguage(lang);
                
                switcher.querySelectorAll('.lang-btn').forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--text)';
                });
                
                btn.classList.add('active');
                btn.style.background = 'var(--accent)';
                btn.style.color = 'white';
            });

            if (btn.classList.contains('active')) {
                btn.style.background = 'var(--accent)';
                btn.style.color = 'white';
            }
        });

        header.appendChild(switcher);
    }

    setLanguage(locale) {
        this.currentLocale = locale;
        localStorage.setItem('locale', locale);
        
        // Тіл файлын қайта жүктеу
        this.loadTranslations().then(() => {
            this.translatePage();
            
            // Тіл өзгергенін хабарлау
            const event = new CustomEvent('languageChanged', { 
                detail: { locale: locale } 
            });
            document.dispatchEvent(event);
        });
    }

    translatePage() {
        // Мәтіндері бар элементтерді аудару
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.innerHTML = translation;
                }
            }
        });

        // Плейсхолдерлерді аудару
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            const translation = this.getTranslation(key);
            if (translation) {
                element.placeholder = translation;
            }
        });

        // Title атрибуттарын аудару
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.dataset.i18nTitle;
            const translation = this.getTranslation(key);
            if (translation) {
                element.title = translation;
            }
        });

        // Alt атрибуттарын аудару
        document.querySelectorAll('[data-i18n-alt]').forEach(element => {
            const key = element.dataset.i18nAlt;
            const translation = this.getTranslation(key);
            if (translation) {
                element.alt = translation;
            }
        });

        // Value атрибуттарын аудару
        document.querySelectorAll('[data-i18n-value]').forEach(element => {
            const key = element.dataset.i18nValue;
            const translation = this.getTranslation(key);
            if (translation) {
                element.value = translation;
            }
        });
    }

    getTranslation(key) {
        return key.split('.').reduce((obj, i) => obj?.[i], this.translations) || key;
    }

    watchLanguageChange() {
        // Тіл өзгергенде бетті жаңарту
        document.addEventListener('languageChanged', (e) => {
            // Динамикалық мазмұнды жаңарту
            this.updateDynamicContent();
        });
    }

    updateDynamicContent() {
        // Машина карточкаларын жаңарту
        const carCards = document.querySelectorAll('.car-card');
        carCards.forEach(card => {
            const category = card.querySelector('.category');
            if (category) {
                const catKey = `categories.${category.dataset.category}`;
                category.textContent = this.getTranslation(catKey);
            }
        });

        // Чатбот жауаптарын жаңарту
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            const welcomeMessage = chatMessages.querySelector('.ai-message');
            if (welcomeMessage) {
                welcomeMessage.querySelector('.message-content').innerHTML = 
                    this.getTranslation('chat.welcome');
            }
        }
    }

    translate(text, params = {}) {
        let translated = this.getTranslation(text);
        
        // Параметрлерді ауыстыру
        Object.keys(params).forEach(key => {
            translated = translated.replace(`{{${key}}}`, params[key]);
        });
        
        return translated;
    }

    formatNumber(number) {
        return new Intl.NumberFormat(this.currentLocale).format(number);
    }

    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat(this.currentLocale, {
            style: 'currency',
            currency: currency
        }).format(amount);
    }

    formatDate(date) {
        return new Intl.DateTimeFormat(this.currentLocale).format(new Date(date));
    }
}

// i18n менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18nManager();
});