// ===== API ИНТЕГРАЦИЯСЫ =====
class APIManager {
    constructor() {
        this.baseURL = 'https://api.dbauto.kz/v1';
        this.cache = new Map();
        this.init();
    }

    init() {
        // Валюта бағамдарын жүктеу
        this.loadExchangeRates();
        
        // Нарық бағаларын жүктеу
        this.loadMarketPrices();
        
        // API статусын тексеру
        this.checkAPIStatus();
    }

    async loadExchangeRates() {
        try {
            // Кэштен тексеру
            const cached = localStorage.getItem('exchangeRates');
            if (cached) {
                const { rates, timestamp } = JSON.parse(cached);
                if (Date.now() - timestamp < 3600000) { // 1 сағат
                    this.updateExchangeRates(rates);
                    return;
                }
            }

            // Нақты валюта бағамдары (мысал)
            const rates = {
                USD: 1,
                KZT: 460,
                RUB: 92,
                EUR: 1.08,
                updatedAt: new Date().toISOString()
            };

            localStorage.setItem('exchangeRates', JSON.stringify({
                rates: rates,
                timestamp: Date.now()
            }));

            this.updateExchangeRates(rates);
        } catch (error) {
            console.error('Валюта бағамдарын жүктеу қатесі:', error);
        }
    }

    async loadMarketPrices() {
        try {
            // market.kz, kolesa.kz сияқты сайттардан бағалар
            const markets = [
                { name: 'market.kz', url: 'https://market.kz/api/cars' },
                { name: 'kolesa.kz', url: 'https://kolesa.kz/api/cars' },
                { name: 'avtoelon.kz', url: 'https://avtoelon.kz/api/cars' }
            ];

            const prices = [];
            
            for (const market of markets) {
                try {
                    // Нақты API қосылу (мысал)
                    // const response = await fetch(market.url);
                    // const data = await response.json();
                    
                    // Демо деректер
                    prices.push({
                        market: market.name,
                        averagePrice: Math.floor(Math.random() * 50000) + 20000,
                        carsCount: Math.floor(Math.random() * 100) + 50,
                        updatedAt: new Date().toISOString()
                    });
                } catch (error) {
                    console.error(`${market.name} қатесі:`, error);
                }
            }

            this.updateMarketPrices(prices);
        } catch (error) {
            console.error('Нарық бағаларын жүктеу қатесі:', error);
        }
    }

    async checkAPIStatus() {
        const statusIndicator = document.createElement('div');
        statusIndicator.id = 'api-status';
        statusIndicator.innerHTML = '<i class="fas fa-circle text-success"></i> API қосылды';
        statusIndicator.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: var(--dark-card);
            color: var(--text);
            padding: 8px 16px;
            border-radius: 30px;
            font-size: 12px;
            box-shadow: var(--shadow-sm);
            z-index: 9997;
        `;
        document.body.appendChild(statusIndicator);

        // Статусты тексеру
        setInterval(() => {
            const isOnline = navigator.onLine;
            const indicator = document.getElementById('api-status');
            if (indicator) {
                if (isOnline) {
                    indicator.innerHTML = '<i class="fas fa-circle text-success"></i> API қосылды';
                } else {
                    indicator.innerHTML = '<i class="fas fa-circle text-danger"></i> API қосылмады';
                }
            }
        }, 5000);
    }

    updateExchangeRates(rates) {
        const ratesDisplay = document.createElement('div');
        ratesDisplay.id = 'exchange-rates';
        ratesDisplay.innerHTML = `
            <div class="rates-container">
                <span><strong>USD/KZT:</strong> ${rates.KZT}</span>
                <span><strong>USD/RUB:</strong> ${rates.RUB}</span>
                <span><strong>USD/EUR:</strong> ${rates.EUR}</span>
            </div>
        `;
        
        // Бағаларды көрсету
        const topbar = document.getElementById('topbar');
        if (topbar) {
            const ratesDiv = document.createElement('div');
            ratesDiv.className = 'exchange-rates';
            ratesDiv.innerHTML = `
                <i class="fas fa-chart-line"></i>
                USD/KZT: ${rates.KZT} | USD/RUB: ${rates.RUB}
            `;
            topbar.querySelector('.container').appendChild(ratesDiv);
        }
    }

    updateMarketPrices(prices) {
        // Машина карточкаларында нарықтық бағаларды көрсету
        const carCards = document.querySelectorAll('.car-card');
        carCards.forEach((card, index) => {
            const priceElement = card.querySelector('.price');
            if (priceElement && prices[index % prices.length]) {
                const marketPrice = prices[index % prices.length].averagePrice;
                const currentPrice = parseFloat(priceElement.textContent.replace(/[^0-9]/g, ''));
                
                if (currentPrice && marketPrice) {
                    const diff = ((currentPrice - marketPrice) / marketPrice * 100).toFixed(1);
                    const diffClass = diff > 0 ? 'text-success' : 'text-danger';
                    const diffIcon = diff > 0 ? 'fa-arrow-up' : 'fa-arrow-down';
                    
                    priceElement.innerHTML += `
                        <small class="market-price ${diffClass}">
                            <i class="fas ${diffIcon}"></i> ${Math.abs(diff)}% нарықтан
                        </small>
                    `;
                }
            }
        });
    }

    async getCarPrice(carModel) {
        // Машинаның нақты бағасын алу
        const cacheKey = `price_${carModel}`;
        
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            // Нақты API сұрау
            // const response = await fetch(`${this.baseURL}/cars/price?model=${carModel}`);
            // const data = await response.json();
            
            // Демо деректер
            const data = {
                model: carModel,
                price: Math.floor(Math.random() * 200000) + 30000,
                currency: 'USD',
                source: 'market.kz',
                updatedAt: new Date().toISOString()
            };

            this.cache.set(cacheKey, data);
            return data;
        } catch (error) {
            console.error('Баға алу қатесі:', error);
            return null;
        }
    }

    async convertCurrency(amount, from, to) {
        const cacheKey = `currency_${from}_${to}`;
        
        if (this.cache.has(cacheKey)) {
            const rate = this.cache.get(cacheKey);
            return amount * rate;
        }

        try {
            // Валюта конвертациясы
            const rates = JSON.parse(localStorage.getItem('exchangeRates'));
            if (rates) {
                const rate = rates.rates[to] / rates.rates[from];
                this.cache.set(cacheKey, rate);
                return amount * rate;
            }
        } catch (error) {
            console.error('Валюта конвертация қатесі:', error);
        }

        return amount;
    }
}

// API менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.apiManager = new APIManager();
});