// Основной JavaScript файл для функциональности сайта

// Фильтрация проектов
document.addEventListener('DOMContentLoaded', function() {
    // Фильтрация на странице проектов
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-large');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Убираем активный класс у всех кнопок
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Добавляем активный класс текущей кнопке
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // Фильтруем проекты
                projectCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'grid';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Валидация форм
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], textarea[required], select[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e53e3e';
                } else {
                    input.style.borderColor = '#e2e8f0';
                }
            });
            
            if (isValid) {
                // В реальном приложении здесь был бы AJAX запрос
                alert('Форма успешно отправлена!');
                this.reset();
            } else {
                alert('Пожалуйста, заполните все обязательные поля.');
            }
        });
    });
    
    // Анимация прогресс-баров при скролле
    const animateOnScroll = function() {
        const skillBars = document.querySelectorAll('.skill-progress, .course-bar');
        
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = (rect.top <= window.innerHeight && rect.bottom >= 0);
            
            if (isVisible && !bar.classList.contains('animated')) {
                bar.classList.add('animated');
            }
        });
    };
    
    // Запускаем анимацию при загрузке и скролле
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Добавление новых записей в дневник
    const entryForm = document.querySelector('.entry-form');
    if (entryForm) {
        entryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const date = this.querySelector('#entryDate').value;
            const title = this.querySelector('#entryTitle').value;
            const description = this.querySelector('#entryDescription').value;
            const status = this.querySelector('#entryStatus').value;
            
            if (date && title && description && status) {
                const entriesList = document.querySelector('.entries-list');
                const newEntry = document.createElement('div');
                newEntry.className = `entry-item ${status}`;
                
                const statusText = status === 'completed' ? '✓ Завершено' : 
                                 status === 'in-progress' ? '⏳ В процессе' : '📅 Запланировано';
                
                newEntry.innerHTML = `
                    <div class="entry-date">${new Date(date).toLocaleDateString('ru-RU')}</div>
                    <div class="entry-content">
                        <h4 class="entry-title">${title}</h4>
                        <p class="entry-description">${description}</p>
                    </div>
                    <div class="entry-status">${statusText}</div>
                `;
                
                entriesList.prepend(newEntry);
                this.reset();
                alert('Запись успешно добавлена!');
            }
        });
    }
});

// Тема приложения (для будущего расширения)
const ThemeManager = {
    currentTheme: 'light',
    
    init() {
        this.loadTheme();
        this.setupThemeToggle();
    },
    
    loadTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
        this.setTheme(savedTheme);
    },
    
    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    },
    
    setupThemeToggle() {
        // Можно добавить переключатель темы в будущем
    }
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    ThemeManager.init();
});