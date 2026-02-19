/* ===== ЖҮКТЕУ МЕНЕДЖЕРІ ===== */
class LoaderManager {
    constructor() {
        this.loaderCount = 0;
        this.createLoader();
    }

    createLoader() {
        // Негізгі жүктеу контейнері
        const loader = document.createElement('div');
        loader.className = 'loader-container';
        loader.id = 'global-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <img src="images/loading/loader-car.svg" alt="Loading...">
                <p>Жүктелуде...</p>
                <div class="progress-infinite"></div>
            </div>
        `;
        document.body.appendChild(loader);
    }

    show() {
        this.loaderCount++;
        const loader = document.getElementById('global-loader');
        if (loader) {
            loader.classList.add('active');
        }
    }

    hide() {
        this.loaderCount--;
        if (this.loaderCount <= 0) {
            this.loaderCount = 0;
            const loader = document.getElementById('global-loader');
            if (loader) {
                loader.classList.remove('active');
            }
        }
    }

    // Карточка скелетонын көрсету
    showSkeleton(container, count = 3) {
        const html = [];
        for (let i = 0; i < count; i++) {
            html.push(`
                <div class="skeleton-wrapper">
                    <div class="skeleton-image"></div>
                    <div class="skeleton-title"></div>
                    <div class="skeleton-price"></div>
                    <div class="skeleton-text"></div>
                    <div class="skeleton-text"></div>
                </div>
            `);
        }
        container.innerHTML = html.join('');
    }

    // Прогресс бар
    showProgress(container, percent) {
        if (!container) return;
        
        let progressBar = container.querySelector('.progress-bar');
        if (!progressBar) {
            container.innerHTML = `
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${percent}%"></div>
                </div>
            `;
        } else {
            progressBar.style.width = percent + '%';
        }
    }

    // Кнопка жүктеу
    buttonLoading(button, isLoading) {
        if (isLoading) {
            button.classList.add('btn-loading');
            button.disabled = true;
        } else {
            button.classList.remove('btn-loading');
            button.disabled = false;
        }
    }

    // Сурет жүктелуін күту
    waitForImage(imageSrc) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = imageSrc;
        });
    }

    // Бет толық жүктелгенше күту
    waitForPageLoad() {
        return new Promise((resolve) => {
            if (document.readyState === 'complete') {
                resolve();
            } else {
                window.addEventListener('load', resolve);
            }
        });
    }
}

// Жүктеу менеджерін іске қосу
window.loaderManager = new LoaderManager();

// Бет жүктелгенде
document.addEventListener('DOMContentLoaded', () => {
    // Бет жүктеу индикаторы
    const pageLoader = document.querySelector('.page-loader');
    if (pageLoader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                pageLoader.classList.add('hidden');
            }, 500);
        });
    }
});

// Сүреттер алдын ала жүктеу
function preloadImages(imageUrls) {
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Сүреттерді lazy load
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('fade-in');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}