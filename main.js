/* ===== DB AUTO SALON - НЕГІЗГІ JAVASCRIPT ===== */
/* Нұсқа: 2.0.0 */
/* Күні: 2026-02-19 */

// ===== ГЛОБАЛЬДЫ АЙНЫМАЛЫЛАР =====
const CONFIG = {
    WHATSAPP_NUMBER: '77781074272',
    CARS_PER_PAGE: 6,
    ANIMATION_DURATION: 300,
    MAX_COMPARE_CARS: 3,
    MAX_WISHLIST_CARS: 10
};

// ===== МАШИНА ДЕРЕКТЕРІ - ЖЕРГІЛІКТІ СУРЕТТЕРМЕН =====
const CARS = [
    // Спорт машиналар
    {
        id: 1,
        name: "Porsche 911 GT3",
        price: 169700,
        image: "images/cars/porsche-911.jpg",
        engine: "4.0L Flat-6",
        horsepower: 502,
        acceleration: 3.2,
        topSpeed: 197,
        fuelType: "Бензин",
        category: "sports",
        year: 2024,
        color: "Қызыл",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    },
    {
        id: 2,
        name: "Porsche 718 Cayman",
        price: 100500,
        image: "images/cars/porsche-718.jpg",
        engine: "4.0L Flat-6",
        horsepower: 414,
        acceleration: 4.2,
        topSpeed: 187,
        fuelType: "Бензин",
        category: "sports",
        year: 2024,
        color: "Көк",
        transmission: "Автомат",
        drive: "RWD",
        featured: false,
        discount: 0
    },
    {
        id: 3,
        name: "Chevrolet Corvette",
        price: 105000,
        image: "images/cars/corvette.jpg",
        engine: "5.5L V8",
        horsepower: 670,
        acceleration: 2.6,
        topSpeed: 195,
        fuelType: "Бензин",
        category: "sports",
        year: 2024,
        color: "Қызыл",
        transmission: "Автомат",
        drive: "RWD",
        featured: false,
        discount: 0
    },
    {
        id: 4,
        name: "Nissan GT-R",
        price: 113540,
        image: "images/cars/nissan-gtr.jpg",
        engine: "3.8L V6",
        horsepower: 565,
        acceleration: 2.9,
        topSpeed: 196,
        fuelType: "Бензин",
        category: "sports",
        year: 2024,
        color: "Көк",
        transmission: "Автомат",
        drive: "AWD",
        featured: false,
        discount: 0
    },
    {
        id: 5,
        name: "Ferrari F8 Tributo",
        price: 276000,
        image: "images/cars/ferrari-f8.jpg",
        engine: "3.9L V8",
        horsepower: 710,
        acceleration: 2.9,
        topSpeed: 211,
        fuelType: "Бензин",
        category: "supercar",
        year: 2024,
        color: "Қызыл",
        transmission: "Автомат",
        drive: "RWD",
        featured: true,
        discount: 0
    },
    {
        id: 6,
        name: "Lamborghini Huracán",
        price: 248000,
        image: "images/cars/lamborghini-huracan.jpg",
        engine: "5.2L V10",
        horsepower: 631,
        acceleration: 2.9,
        topSpeed: 202,
        fuelType: "Бензин",
        category: "supercar",
        year: 2024,
        color: "Сары",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    },
    {
        id: 7,
        name: "McLaren 720S",
        price: 299000,
        image: "images/cars/mclaren-720s.jpg",
        engine: "4.0L V8",
        horsepower: 710,
        acceleration: 2.7,
        topSpeed: 212,
        fuelType: "Бензин",
        category: "supercar",
        year: 2024,
        color: "Қызғылт сары",
        transmission: "Автомат",
        drive: "RWD",
        featured: true,
        discount: 0
    },
    
    // Люкс седандар
    {
        id: 8,
        name: "Mercedes-Benz S-Class",
        price: 419300,
        image: "images/cars/mercedes-s-class.jpg",
        engine: "4.0L V8",
        horsepower: 496,
        acceleration: 4.4,
        topSpeed: 155,
        fuelType: "Бензин",
        category: "luxury",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "RWD",
        featured: true,
        discount: 0
    },
    {
        id: 9,
        name: "BMW 7 Series",
        price: 113100,
        image: "images/cars/bmw-7.jpg",
        engine: "4.4L V8",
        horsepower: 617,
        acceleration: 3.7,
        topSpeed: 177,
        fuelType: "Бензин",
        category: "luxury",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    },
    {
        id: 10,
        name: "Audi A8",
        price: 95000,
        image: "images/cars/audi-a8.jpg",
        engine: "3.0L V6",
        horsepower: 335,
        acceleration: 5.6,
        topSpeed: 155,
        fuelType: "Бензин",
        category: "luxury",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "AWD",
        featured: false,
        discount: 0
    },
    
    // SUV
    {
        id: 11,
        name: "BMW X5 M Competition",
        price: 113100,
        image: "images/cars/bmw-x5.jpg",
        engine: "4.4L V8",
        horsepower: 617,
        acceleration: 3.7,
        topSpeed: 177,
        fuelType: "Бензин",
        category: "suv",
        year: 2024,
        color: "Көк",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    },
    {
        id: 12,
        name: "Land Cruiser 300",
        price: 110000,
        image: "images/cars/land-cruiser.jpg",
        engine: "3.5L V6",
        horsepower: 409,
        acceleration: 6.7,
        topSpeed: 140,
        fuelType: "Бензин",
        category: "suv",
        year: 2024,
        color: "Ақ",
        transmission: "Автомат",
        drive: "4WD",
        featured: true,
        discount: 0
    },
    {
        id: 13,
        name: "Range Rover",
        price: 120000,
        image: "images/cars/range-rover.jpg",
        engine: "4.4L V8",
        horsepower: 523,
        acceleration: 4.5,
        topSpeed: 155,
        fuelType: "Бензин",
        category: "suv",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "4WD",
        featured: true,
        discount: 0
    },
    {
        id: 14,
        name: "Mercedes-Benz G-Class",
        price: 180000,
        image: "images/cars/mercedes-g-class.jpg",
        engine: "4.0L V8",
        horsepower: 577,
        acceleration: 4.5,
        topSpeed: 130,
        fuelType: "Бензин",
        category: "suv",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "4WD",
        featured: true,
        discount: 0
    },
    
    // Седандар
    {
        id: 15,
        name: "Toyota Camry",
        price: 35000,
        image: "images/cars/toyota-camry.jpg",
        engine: "2.5L",
        horsepower: 203,
        acceleration: 7.8,
        topSpeed: 130,
        fuelType: "Бензин",
        category: "sedan",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "FWD",
        featured: false,
        discount: 5
    },
    {
        id: 16,
        name: "Honda Accord",
        price: 32000,
        image: "images/cars/honda-accord.jpg",
        engine: "1.5L",
        horsepower: 192,
        acceleration: 7.3,
        topSpeed: 125,
        fuelType: "Бензин",
        category: "sedan",
        year: 2024,
        color: "Көк",
        transmission: "Автомат",
        drive: "FWD",
        featured: false,
        discount: 0
    },
    {
        id: 17,
        name: "Honda Civic",
        price: 25000,
        image: "images/cars/honda-civic.jpg",
        engine: "2.0L",
        horsepower: 158,
        acceleration: 8.2,
        topSpeed: 120,
        fuelType: "Бензин",
        category: "sedan",
        year: 2024,
        color: "Қызыл",
        transmission: "Автомат",
        drive: "FWD",
        featured: false,
        discount: 0
    },
    {
        id: 18,
        name: "Kia K5",
        price: 24000,
        image: "images/cars/kia-k5.jpg",
        engine: "2.5L",
        horsepower: 191,
        acceleration: 7.0,
        topSpeed: 130,
        fuelType: "Бензин",
        category: "sedan",
        year: 2024,
        color: "Қара",
        transmission: "Автомат",
        drive: "FWD",
        featured: false,
        discount: 0
    },
    {
        id: 19,
        name: "Hyundai Sonata",
        price: 23500,
        image: "images/cars/hyundai-sonata.jpg",
        engine: "2.5L",
        horsepower: 191,
        acceleration: 7.2,
        topSpeed: 130,
        fuelType: "Бензин",
        category: "sedan",
        year: 2024,
        color: "Күміс",
        transmission: "Автомат",
        drive: "FWD",
        featured: false,
        discount: 0
    },
    
    // Электр
    {
        id: 20,
        name: "Tesla Model S Plaid",
        price: 135990,
        image: "images/cars/tesla-model-s.jpg",
        engine: "Электр",
        horsepower: 1020,
        acceleration: 1.99,
        topSpeed: 200,
        fuelType: "Электр",
        category: "electric",
        year: 2024,
        color: "Қызыл",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    },
    {
        id: 21,
        name: "Tesla Model 3",
        price: 45000,
        image: "images/cars/tesla-model-3.jpg",
        engine: "Электр",
        horsepower: 480,
        acceleration: 3.1,
        topSpeed: 162,
        fuelType: "Электр",
        category: "electric",
        year: 2024,
        color: "Ақ",
        transmission: "Автомат",
        drive: "AWD",
        featured: false,
        discount: 0
    },
    {
        id: 22,
        name: "Porsche Taycan",
        price: 120000,
        image: "images/cars/porsche-taycan.jpg",
        engine: "Электр",
        horsepower: 616,
        acceleration: 2.6,
        topSpeed: 161,
        fuelType: "Электр",
        category: "electric",
        year: 2024,
        color: "Көк",
        transmission: "Автомат",
        drive: "AWD",
        featured: true,
        discount: 0
    }
];

// ===== УТИЛИТА ФУНКЦИЯЛАР =====
const Utils = {
    // Debounce функциясы
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Пайдаланушы тілін алу
    getBrowserLanguage() {
        const lang = navigator.language.split('-')[0];
        const supported = ['kk', 'ru', 'en'];
        return supported.includes(lang) ? lang : 'kk';
    },

    // Валютаны форматтау
    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat(this.getBrowserLanguage(), {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },

    // Жеңілдікті есептеу
    calculateDiscount(price, discountPercent) {
        if (discountPercent <= 0) return price;
        const discounted = price - (price * discountPercent / 100);
        return Math.round(discounted);
    },

    // Жадта сақтау
    setStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('LocalStorage қатесі:', error);
            return false;
        }
    },

    // Жадтан оқу
    getStorage(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('LocalStorage қатесі:', error);
            return defaultValue;
        }
    },

    // Хабарландыру көрсету
    showNotification(message, type = 'info', duration = 3000) {
        // Ескі хабарландыруды өшіру
        const oldNotification = document.querySelector('.in-app-notification');
        if (oldNotification) oldNotification.remove();
        
        const notification = document.createElement('div');
        notification.className = `in-app-notification ${type}`;
        
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-times-circle';
        if (type === 'warning') icon = 'fa-exclamation-triangle';
        
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    <i class="fas ${icon}"></i>
                </div>
                <div class="notification-body">
                    <p>${message}</p>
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
            padding: 15px 25px;
            border-radius: 15px;
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            border-left: 4px solid ${type === 'success' ? '#4caf50' : type === 'error' ? '#e63946' : type === 'warning' ? '#ff9800' : '#2196f3'};
            min-width: 300px;
        `;

        document.body.appendChild(notification);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, duration);
    },

    // Скролл функциясы
    scrollTo(element, offset = 0) {
        const target = typeof element === 'string' ? document.querySelector(element) : element;
        if (!target) return;
        
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};

// ===== МАШИНА МЕНЕДЖЕРІ =====
class CarManager {
    constructor() {
        this.cars = CARS;
        this.wishlist = Utils.getStorage('wishlist', []);
        this.compareList = Utils.getStorage('compareList', []);
        this.recentlyViewed = Utils.getStorage('recentlyViewed', []);
        this.init();
    }

    init() {
        this.loadCars();
    }

    loadCars() {
        const storedCars = Utils.getStorage('cars');
        if (storedCars) {
            // Жаңа машиналарды қосу
            this.cars = [...CARS, ...storedCars.filter(car => !CARS.find(c => c.id === car.id))];
        }
    }

    getAllCars() {
        return this.cars;
    }

    getCarById(id) {
        return this.cars.find(car => car.id === id);
    }

    // Сүйіктілер
    getWishlist() {
        return this.wishlist.map(id => this.getCarById(id)).filter(car => car);
    }

    toggleWishlist(carId) {
        const car = this.getCarById(carId);
        if (!car) return false;

        if (this.wishlist.includes(carId)) {
            this.wishlist = this.wishlist.filter(id => id !== carId);
            Utils.showNotification(`${car.name} сүйіктілерден алынып тасталды`, 'info');
        } else {
            if (this.wishlist.length >= CONFIG.MAX_WISHLIST_CARS) {
                Utils.showNotification('Сүйіктілер тізімі толы!', 'warning');
                return false;
            }
            this.wishlist.push(carId);
            Utils.showNotification(`${car.name} сүйіктілерге қосылды!`, 'success');
        }
        
        Utils.setStorage('wishlist', this.wishlist);
        
        // Батырманың стилін жаңарту
        this.updateWishlistButton(carId);
        
        return true;
    }

    updateWishlistButton(carId) {
        const btn = document.querySelector(`.btn-wishlist[onclick*="${carId}"]`);
        if (btn) {
            if (this.wishlist.includes(carId)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        }
    }

    isInWishlist(carId) {
        return this.wishlist.includes(carId);
    }

    // Салыстыру
    getCompareList() {
        return this.compareList.map(id => this.getCarById(id)).filter(car => car);
    }

    toggleCompare(carId) {
        const car = this.getCarById(carId);
        if (!car) return false;

        if (this.compareList.includes(carId)) {
            this.compareList = this.compareList.filter(id => id !== carId);
            Utils.showNotification(`${car.name} салыстыру тізімінен алынып тасталды`, 'info');
        } else {
            if (this.compareList.length >= CONFIG.MAX_COMPARE_CARS) {
                Utils.showNotification(`${CONFIG.MAX_COMPARE_CARS} машинадан артық салыстыру мүмкін емес!`, 'warning');
                return false;
            }
            this.compareList.push(carId);
            Utils.showNotification(`${car.name} салыстыру тізіміне қосылды!`, 'success');
        }
        
        Utils.setStorage('compareList', this.compareList);
        
        // Батырманың стилін жаңарту
        this.updateCompareButton(carId);
        
        if (this.compareList.length >= 2) {
            setTimeout(() => {
                if (confirm('✅ 2 машина таңдалды. Салыстыру бетіне өтуге болады?')) {
                    window.location.href = `compare.html?ids=${this.compareList.join(',')}`;
                }
            }, 500);
        }
        
        return true;
    }

    updateCompareButton(carId) {
        const btn = document.querySelector(`.btn-compare[onclick*="${carId}"]`);
        if (btn) {
            if (this.compareList.includes(carId)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        }
    }

    isInCompare(carId) {
        return this.compareList.includes(carId);
    }

    // Машина карточкасын көрсету
    displayCarCard(car, container) {
        const discountedPrice = Utils.calculateDiscount(car.price, car.discount || 0);
        const hasDiscount = car.discount && car.discount > 0;
        
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';
        col.setAttribute('data-aos', 'fade-up');
        col.setAttribute('data-aos-delay', Math.floor(Math.random() * 200));
        
        col.innerHTML = `
            <div class="car-card glass-card" id="car-${car.id}">
                ${car.featured ? '<span class="badge-featured">🔥 Таңдаулы</span>' : ''}
                ${hasDiscount ? `<span class="badge-discount">-${car.discount}%</span>` : ''}
                <img src="${car.image}" alt="${car.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=DB+Auto'">
                <h3>${car.name}</h3>
                <div class="price-container">
                    ${hasDiscount 
                        ? `<span class="old-price">${Utils.formatCurrency(car.price)}</span>
                           <span class="price discount">${Utils.formatCurrency(discountedPrice)}</span>`
                        : `<span class="price">${Utils.formatCurrency(car.price)}</span>`
                    }
                </div>
                <div class="car-specs">
                    <div class="spec-item">
                        <i class="fas fa-calendar"></i>
                        <span>${car.year}</span>
                    </div>
                    <div class="spec-item">
                        <i class="fas fa-palette"></i>
                        <span>${car.color}</span>
                    </div>
                    <div class="spec-item">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${car.horsepower} hp</span>
                    </div>
                </div>
                <div class="car-actions">
                    <button class="btn-details" onclick="carManager.toggleDetails(${car.id})">
                        <i class="fas fa-info-circle"></i> Толық ақпарат
                    </button>
                    <div class="action-buttons">
                        <button class="btn-wishlist ${this.isInWishlist(car.id) ? 'active' : ''}" 
                                onclick="carManager.toggleWishlist(${car.id})">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="btn-compare ${this.isInCompare(car.id) ? 'active' : ''}" 
                                onclick="carManager.toggleCompare(${car.id})">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                </div>
                <div class="expanded-info" id="details-${car.id}" style="display: none;">
                    <div class="spec-item">
                        <span>Қозғалтқыш:</span>
                        <strong>${car.engine}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Қуат:</span>
                        <strong>${car.horsepower} hp</strong>
                    </div>
                    <div class="spec-item">
                        <span>0-60 mph:</span>
                        <strong>${car.acceleration} с</strong>
                    </div>
                    <div class="spec-item">
                        <span>Макс жылдамдық:</span>
                        <strong>${car.topSpeed} mph</strong>
                    </div>
                    <div class="spec-item">
                        <span>Отын түрі:</span>
                        <strong>${car.fuelType}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Беріліс қорабы:</span>
                        <strong>${car.transmission}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Жетек:</span>
                        <strong>${car.drive}</strong>
                    </div>
                    <button class="btn-whatsapp" onclick="carManager.connectWhatsApp(${car.id})">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    }

    toggleDetails(carId) {
        const details = document.getElementById(`details-${carId}`);
        if (!details) return;
        
        const isVisible = details.style.display === 'block';
        
        // Барлық детальдарды жабу
        document.querySelectorAll('.expanded-info').forEach(el => {
            el.style.display = 'none';
        });
        
        details.style.display = isVisible ? 'none' : 'block';
    }

    connectWhatsApp(carId) {
        const car = this.getCarById(carId);
        if (!car) return;
        
        const message = encodeURIComponent(
            `Сәлеметсіз бе! DB Auto салоны. Мен ${car.name} (${Utils.formatCurrency(car.price)}) туралы сұрақ қойғым келеді.`
        );
        window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${message}`, '_blank');
    }

    displayCars(containerId, limit = 6) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        const displayCars = this.cars.slice(0, limit);
        
        displayCars.forEach(car => {
            this.displayCarCard(car, container);
        });
    }

    displayAllCars(containerId, filterCategory = 'all', searchQuery = '') {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        let filteredCars = this.cars;
        
        if (filterCategory !== 'all') {
            filteredCars = filteredCars.filter(car => car.category === filterCategory);
        }
        
        if (searchQuery) {
            filteredCars = filteredCars.filter(car => 
                car.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        
        filteredCars.forEach(car => {
            this.displayCarCard(car, container);
        });
        
        return filteredCars.length;
    }
}

// ===== ЧАТБОТ МЕНЕДЖЕРІ =====
class ChatbotManager {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        
        if (this.chatMessages && this.userInput && this.sendBtn) {
            this.init();
        }
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    sendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;

        this.addUserMessage(message);
        this.userInput.value = '';

        const loadingId = 'loading-' + Date.now();
        this.addLoadingMessage(loadingId);

        setTimeout(() => {
            this.removeLoadingMessage(loadingId);
            const response = this.getAIResponse(message);
            this.addAIMessage(response);
        }, 1500);
    }

    addUserMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message mb-3';
        messageDiv.innerHTML = `
            <div class="d-flex justify-content-end">
                <div class="flex-grow-1 me-3 text-end">
                    <div class="message-content p-3">
                        ${text}
                    </div>
                </div>
                <div class="flex-shrink-0">
                    <div class="ai-avatar-small bg-secondary">
                        <i class="fas fa-user text-white"></i>
                    </div>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addAIMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message mb-3';
        messageDiv.innerHTML = `
            <div class="d-flex">
                <div class="flex-shrink-0">
                    <div class="ai-avatar-small">
                        <i class="fas fa-robot text-white"></i>
                    </div>
                </div>
                <div class="flex-grow-1 ms-3">
                    <div class="message-content p-3">
                        ${text}
                    </div>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addLoadingMessage(id) {
        const loadingDiv = document.createElement('div');
        loadingDiv.id = id;
        loadingDiv.className = 'message ai-message mb-3';
        loadingDiv.innerHTML = `
            <div class="d-flex">
                <div class="flex-shrink-0">
                    <div class="ai-avatar-small">
                        <i class="fas fa-robot text-white"></i>
                    </div>
                </div>
                <div class="flex-grow-1 ms-3">
                    <div class="message-content p-3">
                        <div class="dot-loading">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.chatMessages.appendChild(loadingDiv);
        this.scrollToBottom();
    }

    removeLoadingMessage(id) {
        document.getElementById(id)?.remove();
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    getAIResponse(query) {
        const lowerQuery = query.toLowerCase();
        
        if (lowerQuery.includes('баға') || lowerQuery.includes('цена') || lowerQuery.includes('price')) {
            if (lowerQuery.includes('порше') || lowerQuery.includes('porsche')) {
                return '🚗 <strong>Porsche 911 GT3</strong> бағасы - <strong class="text-danger">$169,700</strong>.<br>' +
                      '📊 4.0L Flat-6, 502 hp, 0-60 mph: 3.2с<br><br>' +
                      '<a href="https://wa.me/77781074272" class="btn-whatsapp-small" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a>';
            } else if (lowerQuery.includes('bmw')) {
                return '🚗 <strong>BMW X5 M Competition</strong> бағасы - <strong class="text-danger">$113,100</strong>.<br>' +
                      '📊 4.4L V8, 617 hp, 0-60 mph: 3.7с<br><br>' +
                      '<a href="https://wa.me/77781074272" class="btn-whatsapp-small" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a>';
            } else {
                return 'DB Auto салонындағы машиналар бағасы:<br>' +
                       '• Porsche 911 GT3 - $169,700<br>' +
                       '• BMW X5 M - $113,100<br>' +
                       '• Mercedes S-Class - $419,300<br>' +
                       '• Tesla Model S - $135,990<br><br>' +
                       '<a href="all-cars.html" class="btn btn-sm btn-danger">Барлық бағалар</a>';
            }
        } else if (lowerQuery.includes('салыстыр') || lowerQuery.includes('сравни')) {
            return 'Қандай машиналарды салыстырамыз? Мысалы: "Porsche vs BMW"<br><br>' +
                   '<button class="btn btn-sm btn-outline-danger" onclick="window.location.href=\'all-cars.html\'">Салыстыру бетіне өту</button>';
        } else if (lowerQuery.includes('тест') || lowerQuery.includes('драйв')) {
            return '📅 Тест-драйвқа жазылу үшін +7 778 107 42 72 телефонына қоңырау шалыңыз немесе WhatsApp арқылы жазыңыз.<br><br>' +
                   '<a href="https://wa.me/77781074272" class="btn btn-success btn-sm" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a>';
        } else {
            return 'Сәлеметсіз бе! DB Auto салонының AI көмекшісі. Сізге қалай көмектесе аламын?<br><br>' +
                   'Мысалы:<br>' +
                   '• Porsche бағасы қандай?<br>' +
                   '• BMW X5 сипаттамасы<br>' +
                   '• Салыстыру<br>' +
                   '• Тест-драйвқа жазылу';
        }
    }
}

// ===== ГЛОБАЛЬДЫ ФУНКЦИЯЛАР =====
function startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        Utils.showNotification('Браузеріңіз дауыстық көмекшіні қолдамайды', 'error');
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'kk-KZ';
    recognition.interimResults = false;
    
    recognition.onstart = () => {
        Utils.showNotification('Тыңдап тұрмын...', 'info');
    };
    
    recognition.onresult = (event) => {
        const input = document.getElementById('userInput');
        if (input) {
            input.value = event.results[0][0].transcript;
            document.getElementById('sendBtn')?.click();
        }
    };
    
    recognition.onerror = (event) => {
        Utils.showNotification('Қате: ' + event.error, 'error');
    };
    
    recognition.start();
}

function openGoogleMaps() {
    window.open('https://www.google.com/maps/search/?api=1&query=42.898889,71.370833', '_blank');
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]')?.value;
    
    if (!email || !email.includes('@')) {
        Utils.showNotification('Дұрыс email енгізіңіз!', 'warning');
        return false;
    }
    
    const btn = event.target.querySelector('button');
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            Utils.showNotification('Сіз жаңалықтарға жазылдыңыз!', 'success');
            event.target.reset();
        }, 1500);
    }
    
    return false;
}

// ===== БАРЛЫҚ МЕНЕДЖЕРЛЕРДІ ІСКЕ ҚОСУ =====
document.addEventListener('DOMContentLoaded', () => {
    // Глобальды объектілер
    window.Utils = Utils;
    window.carManager = new CarManager();
    
    // Машиналарды көрсету
    if (document.getElementById('carsContainer')) {
        window.carManager.displayCars('carsContainer');
    }
    
    // Чатбот
    if (document.getElementById('chatMessages')) {
        window.chatbotManager = new ChatbotManager();
    }
    
    // AOS жаңарту (динамикалық элементтер үшін)
    if (typeof AOS !== 'undefined') {
        setTimeout(() => {
            AOS.refresh();
        }, 500);
    }
    
    console.log('DB Auto Salon - инициализацияланды!');
});