// ===== ТҮНГІ РЕЖИМ БАСҚАРУ =====
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Тема ауыстыру батырмасын қосу
        this.addThemeSwitch();
        
        // Сақталған теманы орнату
        this.setTheme(this.theme);
        
        // Жүйелік тема өзгерісін қадағалау
        this.watchSystemTheme();
    }

    addThemeSwitch() {
        const header = document.querySelector('#header .container');
        if (!header) return;

        const switchWrapper = document.createElement('div');
        switchWrapper.className = 'theme-switch-wrapper';
        switchWrapper.innerHTML = `
            <label class="theme-switch">
                <input type="checkbox" id="theme-toggle" ${this.theme === 'dark' ? 'checked' : ''}>
                <span class="theme-slider">
                    <i class="fas fa-sun"></i>
                    <i class="fas fa-moon"></i>
                </span>
            </label>
        `;

        header.appendChild(switchWrapper);

        // Батырмаға событие қосу
        const toggle = document.getElementById('theme-toggle');
        toggle.addEventListener('change', (e) => {
            this.setTheme(e.target.checked ? 'dark' : 'light');
        });
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Анимация қосу
        document.body.classList.add('theme-transition');
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 300);

        // Тема өзгергенін хабарлау
        this.dispatchThemeEvent(theme);
        
        // Графиктерді жаңарту
        this.updateCharts(theme);
    }

    watchSystemTheme() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
                const toggle = document.getElementById('theme-toggle');
                if (toggle) toggle.checked = e.matches;
            }
        });
    }

    dispatchThemeEvent(theme) {
        const event = new CustomEvent('themeChanged', { 
            detail: { theme: theme } 
        });
        document.dispatchEvent(event);
    }

    updateCharts(theme) {
        // Chart.js графиктерін жаңарту
        if (window.categoryChart) {
            const textColor = theme === 'dark' ? '#ffffff' : '#333333';
            window.categoryChart.options.plugins.legend.labels.color = textColor;
            window.categoryChart.update();
        }
        
        if (window.viewsChart) {
            const textColor = theme === 'dark' ? '#ffffff' : '#333333';
            window.viewsChart.options.plugins.legend.labels.color = textColor;
            window.viewsChart.update();
        }
    }
}

// Тема менеджерін іске қосу
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});