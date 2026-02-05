/**
 * ПРОФИЛАКТОРИЙ "ЛУНЕВКА" - ГЛАВНЫЙ СКРИПТ
 * Версия 2.0
 * 
 * Этот файл содержит всю JavaScript логику для сайта:
 * - Анимации и интерактивность
 * - Управление навигацией
 * - Формы и валидация
 * - Работа с модальными окнами
 * - API взаимодействие
 */

// ============================================
// КОНСТАНТЫ И ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ============================================

// Конфигурация сайта
const CONFIG = {
    // Статистика для анимации счетчиков
    stats: {
        satisfiedGuests: 2450,
        totalRooms: 24,
        yearsOfWork: 12,
        forestArea: 85
    },
    
    // Изображения для фотогалереи
    galleryImages: [
        {
            src: 'images/room1.jpg',
            title: 'Стандартный номер',
            description: 'Комфортабельный номер с видом на лес'
        },
        {
            src: 'images/room2.jpg',
            title: 'Люкс номер',
            description: 'Просторный номер с балконом и видом на реку'
        },
        {
            src: 'images/room3.jpg',
            title: 'Комфорт номер',
            description: 'Уютный номер для семейного отдыха'
        },
        {
            src: 'images/nature1.jpg',
            title: 'Хвойный лес',
            description: 'Прогулки по живописным лесным тропам'
        },
        {
            src: 'images/nature2.jpg',
            title: 'Река Орда',
            description: 'Вид на реку с территории комплекса'
        },
        {
            src: 'images/territory2.jpg',
            title: 'Пляж',
            description: 'Чистый песчаный берег реки Орда'
        }
    ],
    
    // Номера и цены
    rooms: {
        'Эконом': {
            price: 2500,
            features: ['2 человека', '18 м²', 'Двуспальная кровать'],
            amenities: ['Санузел', 'Телевизор', 'Wi-Fi', 'Холодильник']
        },
        'Стандарт+': {
            price: 3800,
            features: ['3 человека', '25 м²', 'Двуспальная + односпальная'],
            amenities: ['Санузел', 'Телевизор + кабельное', 'Wi-Fi', 'Холодильник', 'Кондиционер', 'Вид на лес']
        },
        'Семейный': {
            price: 5500,
            features: ['4 человека', '35 м²', '2 двуспальные кровати'],
            amenities: ['Санузел с ванной', 'Smart TV', 'Wi-Fi', 'Мини-бар', 'Кондиционер', 'Балкон с видом на реку']
        }
    },
    
    // Контактная информация
    contacts: {
        phone: '+7 (919) 123-45-67',
        email: 'info@lunevka.ru',
        address: 'с. Луневка, ул. Лесная, 15',
        workingHours: 'Круглосуточно'
    }
};

// Глобальные переменные
let isDarkTheme = false;
let currentBooking = {
    roomType: '',
    checkin: '',
    checkout: '',
    totalPrice: 0
};

// ============================================
// ОСНОВНАЯ ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Профилакторий "Луневка" - Загрузка завершена');
    
    // Инициализация всех модулей
    initializeModules();
    initializeComplexImage();
});

/**
 * Инициализация всех модулей сайта
 */
function initializeModules() {
    initializeParticles();
    initializeNavigation();
    initializeThemeToggle();
    initializeScrollAnimations();
    initializeScrollIndicator();
    initializeStatsCounter();
    initializeBookingForm();
    initializeModal();
    initializeScrollToTop();
    setMinDates();
}

// ============================================
// МОДУЛЬ 1: ЧАСТИЦЫ ФОНА
// ============================================

/**
 * Создание анимированных частиц фона
 */
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) {
        console.warn('❌ Контейнер частиц не найден');
        return;
    }
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Случайные параметры для разнообразия
        const size = Math.random() * 15 + 5;
        const opacity = Math.random() * 0.1 + 0.05;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 15;
        
        // Применение стилей
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.opacity = opacity;
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        // Добавление цвета в зависимости от темы
        if (isDarkTheme) {
            particle.style.background = '#3CB371';
        } else {
            particle.style.background = '#2E8B57';
        }
        
        particlesContainer.appendChild(particle);
    }
    
    console.log('✅ Частицы фона созданы');
}

// ============================================
// МОДУЛЬ 2: НАВИГАЦИЯ И МОБИЛЬНОЕ МЕНЮ
// ============================================

/**
 * Инициализация навигации и мобильного меню
 */
function initializeNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (!mobileMenuBtn || !navLinks) {
        console.warn('❌ Элементы навигации не найдены');
        return;
    }
    
    const navItems = document.querySelectorAll('.nav-link');
    
    // Обработчик кнопки мобильного меню
    mobileMenuBtn.addEventListener('click', function() {
        toggleMobileMenu();
    });
    
    // Закрытие меню при клике на ссылку
    navItems.forEach(item => {
        item.addEventListener('click', function(event) {
            event.preventDefault();
            
            if (window.innerWidth <= 768) {
                toggleMobileMenu(false);
            }
            
            // Плавная прокрутка к секции
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    smoothScrollTo(targetElement);
                }
            }
        });
    });
    
    // Закрытие меню при клике вне его
    document.addEventListener('click', function(event) {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(event.target) && 
            !mobileMenuBtn.contains(event.target)) {
            toggleMobileMenu(false);
        }
    });
    
    console.log('✅ Навигация инициализирована');
}

/**
 * Переключение мобильного меню
 * @param {boolean} force - Принудительно открыть/закрыть
 */
function toggleMobileMenu(force) {
    const navLinks = document.getElementById('navLinks');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (!navLinks || !mobileMenuBtn) return;
    
    const menuIcon = mobileMenuBtn.querySelector('i');
    
    if (force !== undefined) {
        if (force) {
            navLinks.classList.add('active');
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    } else {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    }
}

/**
 * Плавная прокрутка к элементу
 * @param {HTMLElement} element - Целевой элемент
 */
function smoothScrollTo(element) {
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 0;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// ============================================
// МОДУЛЬ 3: ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ
// ============================================

/**
 * Инициализация переключателя темы
 */
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
        console.warn('❌ Переключатель темы не найден');
        return;
    }
    
    const themeIcon = themeToggle.querySelector('i');
    
    // Проверка сохраненной темы в localStorage
    const savedTheme = localStorage.getItem('lunevka-theme');
    if (savedTheme === 'dark') {
        enableDarkTheme();
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
    
    // Обработчик клика на переключатель
    themeToggle.addEventListener('click', function() {
        isDarkTheme = !isDarkTheme;
        
        if (isDarkTheme) {
            enableDarkTheme();
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
            localStorage.setItem('lunevka-theme', 'dark');
        } else {
            disableDarkTheme();
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
            localStorage.setItem('lunevka-theme', 'light');
        }
        
        // Обновление частиц фона
        updateParticlesColor();
        
        console.log(`🌓 Тема изменена: ${isDarkTheme ? 'темная' : 'светлая'}`);
    });
    
    console.log('✅ Переключатель темы инициализирован');
}

/**
 * Включение темной темы
 */
function enableDarkTheme() {
    document.body.classList.add('dark-theme');
    isDarkTheme = true;
}

/**
 * Выключение темной темы
 */
function disableDarkTheme() {
    document.body.classList.remove('dark-theme');
    isDarkTheme = false;
}

/**
 * Обновление цвета частиц при смене темы
 */
function updateParticlesColor() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        if (isDarkTheme) {
            particle.style.background = '#3CB371';
        } else {
            particle.style.background = '#2E8B57';
        }
    });
}

// ============================================
// МОДУЛЬ 4: АНИМАЦИИ ПРИ СКРОЛЛЕ
// ============================================

/**
 * Инициализация анимаций при скролле
 */
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animatedElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Специальная обработка для счетчиков статистики
                if (entry.target.classList.contains('stats')) {
                    startStatsAnimation();
                }
                
                // Остановка наблюдения после анимации
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Начало наблюдения за элементами
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // Анимация заголовков при загрузке
    const animatedTitles = document.querySelectorAll('.animate-title');
    animatedTitles.forEach((title, index) => {
        setTimeout(() => {
            title.style.animation = 'fadeInUp 0.8s forwards';
        }, index * 100);
    });
    
    // Обработчик скролла для header
    window.addEventListener('scroll', handleHeaderScroll);
    
    console.log('✅ Анимации при скролле инициализированы');
}

/**
 * Обработка скролла для изменения header
 */
function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// ============================================
// МОДУЛЬ 5: ИНДИКАТОР ПРОКРУТКИ
// ============================================

/**
 * Инициализация индикатора прокрутки
 */
function initializeScrollIndicator() {
    const scrollIndicator = document.getElementById('scrollIndicator');
    if (!scrollIndicator) {
        console.warn('❌ Индикатор прокрутки не найден');
        return;
    }
    
    const sections = [
        { id: 'home', name: 'Главная' },
        { id: 'about', name: 'О нас' },
        { id: 'rooms', name: 'Номера' },
        { id: 'services', name: 'Услуги' },
        { id: 'contact', name: 'Контакты' }
    ];
    
    // Проверка существования секций
    sections.forEach(section => {
        if (!document.getElementById(section.id)) {
            console.warn(`❌ Секция ${section.id} не найдена`);
        }
    });
    
    // Создание точек для каждой секции
    sections.forEach(section => {
        const dot = document.createElement('div');
        dot.classList.add('scroll-dot');
        dot.setAttribute('data-section', section.id);
        dot.setAttribute('title', section.name);
        
        // Обработчик клика для прокрутки
        dot.addEventListener('click', () => {
            const targetSection = document.getElementById(section.id);
            if (targetSection) {
                smoothScrollTo(targetSection);
            }
        });
        
        scrollIndicator.appendChild(dot);
    });
    
    // Обновление активной точки при скролле
    window.addEventListener('scroll', updateScrollIndicator);
    
    console.log('✅ Индикатор прокрутки инициализирован');
}

/**
 * Обновление активной точки индикатора
 */
function updateScrollIndicator() {
    const dots = document.querySelectorAll('.scroll-dot');
    if (dots.length === 0) return;
    
    const sections = ['home', 'about', 'rooms', 'services', 'contact'];
    let currentSection = '';
    const scrollPosition = window.scrollY + 100;
    
    // Определение текущей секции
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = sectionId;
            }
        }
    });
    
    // Обновление классов точек
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('data-section') === currentSection) {
            dot.classList.add('active');
        }
    });
}

// ============================================
// МОДУЛЬ 6: СЧЕТЧИКИ СТАТИСТИКИ
// ============================================

/**
 * Инициализация счетчиков статистики
 */
function initializeStatsCounter() {
    // Проверяем существование элементов счетчиков
    const statElements = ['stat1', 'stat2', 'stat3', 'stat4'];
    statElements.forEach(id => {
        if (!document.getElementById(id)) {
            console.warn(`❌ Счетчик ${id} не найден`);
        }
    });
    
    console.log('✅ Счетчики статистики готовы к запуску');
}

/**
 * Запуск анимации счетчиков статистики
 */
function startStatsAnimation() {
    // Проверяем, не были ли уже запущены счетчики
    if (document.getElementById('stat1').classList.contains('animated')) {
        return;
    }
    
    // Анимация для каждого счетчика
    animateCounter('stat1', CONFIG.stats.satisfiedGuests);
    animateCounter('stat2', CONFIG.stats.totalRooms);
    animateCounter('stat3', CONFIG.stats.yearsOfWork);
    animateCounter('stat4', CONFIG.stats.forestArea);
    
    console.log('✅ Анимация счетчиков запущена');
}

/**
 * Анимация отдельного счетчика
 * @param {string} elementId - ID элемента счетчика
 * @param {number} targetValue - Целевое значение
 */
function animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.classList.add('animated');
    
    const duration = 2000; // 2 секунды
    const increment = targetValue / (duration / 16); // 60 FPS
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= targetValue) {
            current = targetValue;
            clearInterval(timer);
        }
        
        // Форматирование чисел
        let displayValue;
        if (targetValue >= 1000) {
            displayValue = Math.floor(current).toLocaleString('ru-RU');
        } else {
            displayValue = Math.floor(current);
        }
        
        element.textContent = displayValue;
    }, 16); // ~60 FPS
}

// ============================================
// МОДУЛЬ 7: ФОРМА БРОНИРОВАНИЯ
// ============================================

/**
 * Инициализация формы бронирования
 */
function initializeBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) {
        console.warn('❌ Форма бронирования не найдена');
        return;
    }
    
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const roomTypeSelect = document.getElementById('roomType');
    const bookButtons = document.querySelectorAll('.book-room');
    
    // Обработчик отправки формы
    bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Обработчики изменения дат
    if (checkinInput) {
        checkinInput.addEventListener('change', updateCheckoutMinDate);
    }
    
    if (checkoutInput) {
        checkoutInput.addEventListener('change', calculateTotalPrice);
    }
    
    // Обработчик изменения типа номера
    if (roomTypeSelect) {
        roomTypeSelect.addEventListener('change', calculateTotalPrice);
    }
    
    // Обработчики кнопок "Забронировать" на карточках номеров
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const roomType = this.getAttribute('data-room');
            if (roomType) {
                openBookingModal(roomType);
            }
        });
    });
    
    // Валидация телефона
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', validatePhone);
    }
    
    console.log('✅ Форма бронирования инициализирована');
}

/**
 * Установка минимальных дат для бронирования
 */
function setMinDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Форматирование дат в YYYY-MM-DD
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        checkinInput.min = formatDate(today);
        checkinInput.value = formatDate(today);
        
        checkoutInput.min = formatDate(tomorrow);
        checkoutInput.value = formatDate(tomorrow);
        
        // Сохранение в глобальную переменную
        currentBooking.checkin = formatDate(today);
        currentBooking.checkout = formatDate(tomorrow);
        
        // Рассчитать стоимость
        calculateTotalPrice();
    }
}

/**
 * Обновление минимальной даты выезда
 */
function updateCheckoutMinDate() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput && checkinInput.value) {
        const checkinDate = new Date(checkinInput.value);
        const nextDay = new Date(checkinDate);
        nextDay.setDate(nextDay.getDate() + 1);
        
        checkoutInput.min = nextDay.toISOString().split('T')[0];
        
        // Если текущая дата выезда раньше новой минимальной
        if (new Date(checkoutInput.value) < nextDay) {
            checkoutInput.value = nextDay.toISOString().split('T')[0];
        }
        
        currentBooking.checkin = checkinInput.value;
        currentBooking.checkout = checkoutInput.value;
        calculateTotalPrice();
    }
}

/**
 * Расчет общей стоимости бронирования
 */
function calculateTotalPrice() {
    const roomTypeSelect = document.getElementById('roomType');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (!roomTypeSelect || !checkinInput || !checkoutInput || 
        !roomTypeSelect.value || !checkinInput.value || !checkoutInput.value) {
        return;
    }
    
    const roomType = roomTypeSelect.value;
    const checkin = new Date(checkinInput.value);
    const checkout = new Date(checkoutInput.value);
    
    // Расчет количества ночей
    const timeDiff = checkout.getTime() - checkin.getTime();
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    if (nights <= 0) {
        return;
    }
    
    // Получение цены за номер
    const roomPrice = CONFIG.rooms[roomType]?.price || 0;
    const totalPrice = roomPrice * nights;
    
    // Обновление глобальной переменной
    currentBooking.roomType = roomType;
    currentBooking.totalPrice = totalPrice;
    
    // Обновление отображения стоимости
    updatePriceDisplay(totalPrice, nights);
}

/**
 * Обновление отображения стоимости
 */
function updatePriceDisplay(totalPrice, nights) {
    const priceDisplay = document.getElementById('priceDisplay') || createPriceDisplay();
    priceDisplay.textContent = `Итого: ${nights} ночей × ${CONFIG.rooms[currentBooking.roomType]?.price || 0} ₽ = ${totalPrice} ₽`;
}

/**
 * Создание элемента для отображения цены
 */
function createPriceDisplay() {
    const form = document.getElementById('bookingForm');
    const priceDisplay = document.createElement('div');
    priceDisplay.id = 'priceDisplay';
    priceDisplay.className = 'price-display';
    priceDisplay.style.cssText = `
        margin: 15px 0;
        padding: 10px;
        background: var(--light-green);
        border-radius: 8px;
        font-weight: bold;
        text-align: center;
    `;
    
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.parentNode.insertBefore(priceDisplay, submitButton);
    }
    
    return priceDisplay;
}

/**
 * Валидация номера телефона
 * @param {Event} event - Событие ввода
 */
function validatePhone(event) {
    const input = event.target;
    let value = input.value.replace(/\D/g, '');
    
    // Форматирование: +7 (XXX) XXX-XX-XX
    if (value.length > 0) {
        if (value[0] !== '7') {
            value = '7' + value;
        }
        
        let formattedValue = '+7';
        
        if (value.length > 1) {
            formattedValue += ' (' + value.substring(1, 4);
        }
        if (value.length >= 4) {
            formattedValue += ') ' + value.substring(4, 7);
        }
        if (value.length >= 7) {
            formattedValue += '-' + value.substring(7, 9);
        }
        if (value.length >= 9) {
            formattedValue += '-' + value.substring(9, 11);
        }
        
        input.value = formattedValue;
    }
}

/**
 * Обработчик отправки формы бронирования
 * @param {Event} event - Событие отправки формы
 */
function handleBookingSubmit(event) {
    event.preventDefault();
    
    // Сбор данных формы
    const formData = {
        name: document.getElementById('name')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        email: document.getElementById('email')?.value || '',
        roomType: document.getElementById('roomType')?.value || '',
        checkin: document.getElementById('checkin')?.value || '',
        checkout: document.getElementById('checkout')?.value || '',
        message: document.getElementById('message')?.value || '',
        totalPrice: currentBooking.totalPrice
    };
    
    // Валидация
    if (!validateFormData(formData)) {
        return;
    }
    
    // Показать индикатор загрузки
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
    submitButton.disabled = true;
    
    // Имитация отправки на сервер
    setTimeout(() => {
        // В реальном проекте здесь был бы fetch запрос
        
        // Показать сообщение об успехе
        showNotification('✅ Заявка успешно отправлена! Мы свяжемся с вами в течение часа.', 'success');
        
        // Сброс формы
        event.target.reset();
        
        // Восстановление кнопки
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Сброс глобальной переменной
        currentBooking = {
            roomType: '',
            checkin: '',
            checkout: '',
            totalPrice: 0
        };
        
        // Установка дат по умолчанию
        setMinDates();
        
        console.log('📨 Данные формы:', formData);
        
    }, 1500);
}

/**
 * Валидация данных формы
 * @param {Object} formData - Данные формы
 * @returns {boolean} - Результат валидации
 */
function validateFormData(formData) {
    // Проверка обязательных полей
    if (!formData.name.trim()) {
        showNotification('Пожалуйста, введите ваше имя', 'error');
        return false;
    }
    
    if (!formData.phone.trim() || formData.phone.length < 10) {
        showNotification('Пожалуйста, введите корректный номер телефона', 'error');
        return false;
    }
    
    if (!formData.roomType) {
        showNotification('Пожалуйста, выберите тип номера', 'error');
        return false;
    }
    
    // Валидация email (если указан)
    if (formData.email && !isValidEmail(formData.email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return false;
    }
    
    // Валидация дат
    const checkin = new Date(formData.checkin);
    const checkout = new Date(formData.checkout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkin < today) {
        showNotification('Дата заезда не может быть в прошлом', 'error');
        return false;
    }
    
    if (checkout <= checkin) {
        showNotification('Дата выезда должна быть позже даты заезда', 'error');
        return false;
    }
    
    return true;
}

/**
 * Проверка валидности email
 * @param {string} email - Email для проверки
 * @returns {boolean} - Результат проверки
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// МОДУЛЬ 8: МОДАЛЬНОЕ ОКНО
// ============================================

/**
 * Инициализация модального окна
 */
function initializeModal() {
    const modalClose = document.getElementById('modalClose');
    
    if (modalClose) {
        // Обработчик закрытия модального окна
        modalClose.addEventListener('click', closeModal);
    }
    
    // Закрытие по клику вне окна
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeModal();
            }
        });
    }
    
    // Закрытие по клавише Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
    
    console.log('✅ Модальное окно инициализировано');
}

/**
 * Открытие модального окна бронирования
 * @param {string} roomType - Тип номера
 */
function openBookingModal(roomType) {
    const modal = document.getElementById('bookingModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    // Получение информации о номере
    const roomInfo = CONFIG.rooms[roomType];
    if (!roomInfo) {
        showNotification('Информация о номере не найдена', 'error');
        return;
    }
    
    // Создание содержимого модального окна
    modalBody.innerHTML = `
        <div class="modal-header">
            <h3>Бронирование: ${roomType}</h3>
            <p class="modal-price">${roomInfo.price} ₽ / сутки</p>
        </div>
        
        <div class="modal-content">
            <div class="room-info">
                <h4>Особенности номера:</h4>
                <ul>
                    ${roomInfo.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
                
                <h4>Удобства:</h4>
                <ul>
                    ${roomInfo.amenities.map(amenity => `<li><i class="fas fa-check"></i> ${amenity}</li>`).join('')}
                </ul>
            </div>
            
            <div class="booking-form-modal">
                <form id="modalBookingForm">
                    <div class="form-group">
                        <input type="text" id="modalName" placeholder="Ваше имя" required>
                    </div>
                    
                    <div class="form-group">
                        <input type="tel" id="modalPhone" placeholder="Телефон" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>Дата заезда:</label>
                            <input type="date" id="modalCheckin" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Дата выезда:</label>
                            <input type="date" id="modalCheckout" required>
                        </div>
                    </div>
                    
                    <div id="modalPriceDisplay" class="modal-price-display" style="margin: 15px 0; padding: 10px; background: #f0f8ff; border-radius: 8px; text-align: center; font-weight: bold;"></div>
                    
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-calendar-check"></i> Подтвердить бронирование
                    </button>
                </form>
            </div>
        </div>
    `;
    
    // Открытие модального окна
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Установка типа номера в глобальную переменную
    currentBooking.roomType = roomType;
    
    // Установка минимальных дат
    const modalCheckin = document.getElementById('modalCheckin');
    const modalCheckout = document.getElementById('modalCheckout');
    
    if (modalCheckin && modalCheckout) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        modalCheckin.min = today.toISOString().split('T')[0];
        modalCheckin.value = today.toISOString().split('T')[0];
        
        modalCheckout.min = tomorrow.toISOString().split('T')[0];
        modalCheckout.value = tomorrow.toISOString().split('T')[0];
        
        // Расчет начальной стоимости
        const nights = 1;
        const totalPrice = roomInfo.price * nights;
        document.getElementById('modalPriceDisplay').textContent = 
            `Итого: ${nights} ночь × ${roomInfo.price} ₽ = ${totalPrice} ₽`;
        
        // Обработчики изменения дат
        modalCheckin.addEventListener('change', function() {
            updateModalPrice();
        });
        
        modalCheckout.addEventListener('change', function() {
            updateModalPrice();
        });
    }
    
    // Обработчик формы в модальном окне
    const modalForm = document.getElementById('modalBookingForm');
    if (modalForm) {
        modalForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Сбор данных
            const modalFormData = {
                name: document.getElementById('modalName')?.value || '',
                phone: document.getElementById('modalPhone')?.value || '',
                roomType: roomType,
                checkin: modalCheckin?.value || '',
                checkout: modalCheckout?.value || ''
            };
            
            // Валидация и отправка
            if (validateFormData(modalFormData)) {
                // Имитация отправки
                showNotification('✅ Бронирование подтверждено! Мы свяжемся с вами для уточнения деталей.', 'success');
                closeModal();
            }
        });
        
        // Валидация телефона в модальном окне
        const modalPhone = document.getElementById('modalPhone');
        if (modalPhone) {
            modalPhone.addEventListener('input', validatePhone);
        }
    }
}

/**
 * Обновление цены в модальном окне
 */
function updateModalPrice() {
    const modalCheckin = document.getElementById('modalCheckin');
    const modalCheckout = document.getElementById('modalCheckout');
    const priceDisplay = document.getElementById('modalPriceDisplay');
    
    if (!modalCheckin || !modalCheckout || !priceDisplay || !currentBooking.roomType) return;
    
    const roomInfo = CONFIG.rooms[currentBooking.roomType];
    if (!roomInfo) return;
    
    const checkin = new Date(modalCheckin.value);
    const checkout = new Date(modalCheckout.value);
    
    if (checkin >= checkout) return;
    
    const timeDiff = checkout.getTime() - checkin.getTime();
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
    const totalPrice = roomInfo.price * nights;
    
    const nightWord = nights === 1 ? 'ночь' : 
                     nights >= 2 && nights <= 4 ? 'ночи' : 'ночей';
    
    priceDisplay.textContent = `Итого: ${nights} ${nightWord} × ${roomInfo.price} ₽ = ${totalPrice} ₽`;
}

/**
 * Закрытие модального окна
 */
function closeModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ============================================
// МОДУЛЬ 9: КНОПКА "НАВЕРХ"
// ============================================

/**
 * Инициализация кнопки "Наверх"
 */
function initializeScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (!scrollToTopBtn) {
        console.warn('❌ Кнопка "Наверх" не найдена');
        return;
    }
    
    // Показать/скрыть кнопку при скролле
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Обработчик клика
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    console.log('✅ Кнопка "Наверх" инициализирована');
}

// ============================================
// МОДУЛЬ 10: ИЗОБРАЖЕНИЕ КОМПЛЕКСА И ФОТОГАЛЕРЕЯ
// ============================================

/**
 * ИНИЦИАЛИЗАЦИЯ ИЗОБРАЖЕНИЯ КОМПЛЕКСА И ФОТОГАЛЕРЕИ
 */

function initializeComplexImage() {
    console.log('🖼️ Инициализация изображения комплекса и фотогалереи...');
    
    const mainImage = document.getElementById('mainComplexImage');
    
    // Проверка, существует ли элемент на этой странице
    if (!mainImage) {
        console.log('ℹ️ Изображение комплекса не найдено на этой странице');
        return;
    }
    
    const imageLoader = document.getElementById('imageLoader');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const zoomBtn = document.querySelector('.image-zoom-btn');
    const playBtn = document.querySelector('.image-play-btn');
    
    let currentImageIndex = 0;
    
    // Функция загрузки изображения
    function loadImage(imageSrc, imageElement) {
        if (!imageElement) return;
        
        // Показываем индикатор загрузки
        if (imageLoader) {
            imageLoader.classList.remove('hidden');
        }
        
        const img = new Image();
        
        img.onload = function() {
            imageElement.src = imageSrc;
            imageElement.classList.add('loaded');
            
            // Скрываем индикатор загрузки
            if (imageLoader) {
                setTimeout(() => {
                    imageLoader.classList.add('hidden');
                }, 500);
            }
            
            console.log(`✅ Изображение загружено: ${imageSrc}`);
        };
        
        img.onerror = function() {
            console.error(`❌ Ошибка загрузки изображения: ${imageSrc}`);
            
            // Заменяем на placeholder
            imageElement.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop';
            imageElement.alt = 'Изображение временно недоступно';
            imageElement.classList.add('loaded');
            
            // Скрываем индикатор загрузки
            if (imageLoader) {
                imageLoader.classList.add('hidden');
            }
            
            showNotification('Изображение временно недоступно. Используется запасное изображение.', 'warning');
        };
        
        img.src = imageSrc;
    }
    
    // Инициализация главного изображения
    if (mainImage) {
        loadImage(mainImage.src, mainImage);
        
        // Ленивая загрузка
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadImage(mainImage.src, mainImage);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        observer.observe(mainImage);
    }
    
    // Обработчики для миниатюр
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            const imageTitle = this.getAttribute('data-title');
            
            if (mainImage && imageSrc) {
                // Обновляем активную миниатюру
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Загружаем новое изображение
                loadImage(imageSrc, mainImage);
                currentImageIndex = index;
                
                // Обновляем подпись
                updateImageCaption(imageTitle);
                
                console.log(`🖼️ Выбрано изображение: ${imageTitle}`);
            }
        });
    });
    
    // Функция обновления подписи
    function updateImageCaption(title) {
        const caption = document.querySelector('.image-caption p');
        if (caption) {
            caption.innerHTML = `<i class="fas fa-info-circle"></i> ${title}`;
        }
    }
    
    // Увеличение изображения
    if (zoomBtn) {
        zoomBtn.addEventListener('click', function() {
            const currentImage = document.getElementById('mainComplexImage');
            openImageModal({
                src: currentImage.src,
                title: document.querySelector('.image-caption p')?.textContent || 'Изображение комплекса',
                description: 'Профилакторий "Луневка"'
            });
        });
    }
    
    // Видеоэкскурсия
    if (playBtn) {
        playBtn.addEventListener('click', function() {
            showVideoTour();
        });
    }
    
    // Инициализация фотогалереи
    initializePhotoGallery();
    
    console.log('✅ Изображение комплекса и фотогалерея инициализированы');
}

/**
 * Инициализация фотогалереи
 */
function initializePhotoGallery() {
    // Добавляем обработчики для кликов по изображениям в фотогалерее
    const featureImages = document.querySelectorAll('.complex-features .feature-image');
    
    featureImages.forEach((image, index) => {
        image.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h4')?.textContent || '';
            const description = this.querySelector('p')?.textContent || '';
            
            openImageModal({
                src: img.src,
                title: title,
                description: description
            });
        });
    });
    
    console.log(`✅ Обработчики фотогалереи добавлены для ${featureImages.length} изображений`);
}

// ============================================
// УТИЛИТЫ И ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================

/**
 * Показать уведомление
 * @param {string} message - Текст уведомления
 * @param {string} type - Тип уведомления (success, error, info)
 */
function showNotification(message, type = 'info') {
    // Удаление старых уведомлений
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    // Создание элемента уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 
                             type === 'error' ? 'exclamation-circle' : 
                             'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Добавление стилей
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#d4edda' : 
                     type === 'error' ? '#f8d7da' : 
                     '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : 
                type === 'error' ? '#721c24' : 
                '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : 
                          type === 'error' ? '#f5c6cb' : 
                          '#bee5eb'};
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        min-width: 300px;
        max-width: 400px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    // Обработчик закрытия
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

/**
 * Открытие модального окна с изображением
 * @param {Object} imageData - Данные изображения {src, title, description}
 */
function openImageModal(imageData) {
    // Создание модального окна для изображения
    const modalHTML = `
        <div class="fullscreen-modal" id="imageModal">
            <div class="image-modal">
                <div class="modal-close" id="modalImageClose">&times;</div>
                <div class="modal-image">
                    <img src="${imageData.src}" 
                         alt="${imageData.title}"
                         onerror="this.onerror=null; this.src='https://via.placeholder.com/800x600/2E8B57/FFFFFF?text=${encodeURIComponent(imageData.title)}';">
                    <div class="image-info">
                        <h3>${imageData.title}</h3>
                        <p class="image-description">${imageData.description}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Создание и отображение модального окна
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    
    // Удаляем существующее модальное окно изображения
    const existingModal = document.getElementById('imageModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    document.body.appendChild(modalContainer.firstElementChild);
    document.body.style.overflow = 'hidden';
    
    // Добавить обработчик закрытия
    const closeBtn = document.getElementById('modalImageClose');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeImageModal);
    }
    
    // Закрытие по клику на фон
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeImageModal();
            }
        });
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
}

/**
 * Закрытие модального окна изображения
 */
function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

/**
 * Показать видеоэкскурсию
 */
function showVideoTour() {
    showNotification('Видеоэкскурсия будет доступна в ближайшее время!', 'info');
}

// Добавление CSS анимаций для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 1rem;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification i {
        font-size: 1.2rem;
    }
    
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #2E8B57, #3CB371);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    
    .scroll-to-top.show {
        display: flex;
    }
    
    .scroll-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 16px rgba(0,0,0,0.3);
    }
`;
document.head.appendChild(style);

// ============================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ПОЛНОЙ ЗАГРУЗКЕ СТРАНИЦЫ
// ============================================

window.addEventListener('load', function() {
    console.log('🎉 Профилакторий "Луневка" полностью загружен и готов к работе!');
    
    // Показать приветственное сообщение
    setTimeout(() => {
        showNotification('Добро пожаловать в профилакторий "Луневка"!', 'info');
    }, 1000);
});

// ============================================
// ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ HTML
// ============================================

// Экспорт функций для использования в HTML onclick
window.openBookingModal = openBookingModal;
window.smoothScrollTo = function(selector) {
    const element = document.querySelector(selector);
    if (element) {
        smoothScrollTo(element);
    }
};
window.closeImageModal = closeImageModal;