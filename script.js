/* ============================================ */
/* КОНФИГУРАЦИЯ ДАТЫ СВАДЬБЫ                   */
/* ============================================ */
// Дата свадьбы: 8 августа 2026, 15:00 (время церемонии)
const WEDDING_DATE = new Date('2026-07-18T15:00:00').getTime();

/* ============================================ */
/* 1. ОБРАТНЫЙ ОТСЧЁТ ДО СВАДЬБЫ               */
/* ============================================ */
function updateCountdown() {
    const now = new Date().getTime();
    const distance = WEDDING_DATE - now;

    // Если свадьба уже прошла
    if (distance < 0) {
        document.querySelector('.countdown').innerHTML =
            '<h2 class="section-title">Спасибо, что были с нами в этот день! 💕</h2>';
        return;
    }

    // Вычисляем дни, часы, минуты, секунды
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Обновляем значения в DOM с добавлением ведущего нуля
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Запускаем счётчик сразу и обновляем каждую секунду
updateCountdown();
setInterval(updateCountdown, 1000);

/* ============================================ */
/* 2. АНИМАЦИЯ ПАДАЮЩИХ ЛЕПЕСТКОВ              */
/* ============================================ */
function createPetal() {
    const container = document.getElementById('petals-container');
    const petal = document.createElement('div');
    petal.classList.add('petal');

    // Случайный выбор символа лепестка/сердечка
    const petals = ['🌸', '💮', '🌺', '♥', '✿'];
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];

    // Случайная начальная позиция по горизонтали
    petal.style.left = Math.random() * 100 + 'vw';

    // Случайный размер (15-30px)
    const size = Math.random() * 15 + 15;
    petal.style.fontSize = size + 'px';

    // Случайная длительность падения (8-15 секунд)
    const duration = Math.random() * 7 + 8;
    petal.style.animationDuration = duration + 's';

    // Случайная задержка перед началом (0-5 секунд)
    petal.style.animationDelay = Math.random() * 5 + 's';

    container.appendChild(petal);

    // Удаляем лепесток после завершения анимации, чтобы не засорять DOM
    setTimeout(() => {
        petal.remove();
    }, (duration + 5) * 1000);
}

// Создаём лепестки каждые 600мс
setInterval(createPetal, 600);

// Начальная партия из 10 лепестков
for (let i = 0; i < 10; i++) {
    setTimeout(createPetal, i * 300);
}

/* ============================================ */
/* 3. ПЛАВНОЕ ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ ПРИ СКРОЛЛЕ  */
/* ============================================ */
// Используем IntersectionObserver — современный и производительный способ
const observerOptions = {
    root: null,            // Наблюдаем за всем viewport
    threshold: 0.15,       // Элемент считается видимым при 15% появления
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Если элемент появился в зоне видимости
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Отключаем наблюдение за этим элементом (анимируется один раз)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Наблюдаем за всеми элементами с классом fade-in
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Наблюдаем за элементами таймлайна
document.querySelectorAll('.timeline__item').forEach(el => observer.observe(el));

/* ============================================ */
/* 4. ОБРАБОТКА ФОРМЫ RSVP                     */
/* ============================================ */
const rsvpForm = document.getElementById('rsvpForm');
const modal = document.getElementById('thankYouModal');
const modalClose = document.getElementById('modalClose');

rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Предотвращаем стандартную отправку

    // Собираем данные формы
    const formData = new FormData(rsvpForm);
    const data = {
        name: formData.get('name'),
        attendance: formData.get('attendance'),
        guests: formData.get('guests'),
        wishes: formData.get('wishes')
    };

    // Выводим в консоль (здесь можно отправить на сервер)
    console.log('📩 Данные RSVP:', data);
// 1. Вставьте сюда URL, который вы получили на Шаге 3 (из прошлого сообщения)
const scriptUrl = 'https://script.google.com/macros/s/AKfycbzVuYs6d6LpDbYahIrth4knhtu5GuwtwkyaXlK5Aw4P_K53QqT8vqPRTOEfOoPowhFS/exec';

// 2. Трансформируем ваш объект data в формат параметров
const searchParams = new URLSearchParams();
for (const key in data) {
    searchParams.append(key, data[key]);
}

// 3. Отправляем данные
fetch(scriptUrl, {
    method: 'POST',
    body: searchParams,
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    }
})
.then(response => response.json())
.then(result => {
    if (result.result === 'success') {
        alert('Спасибо! Ваши данные успешно сохранены.');
        rsvpForm.reset(); // Очищаем форму после успешной отправки
    } else {
        console.error('Ошибка скрипта Google:', result.error);
        alert('Произошла ошибка при сохранении данных.');
    }
})
.catch(error => {
    console.error('Ошибка сети/запроса:', error);
    alert('Не удалось связаться с сервером. Проверьте интернет-соединение.');
});
    // Показываем модальное окно благодарности
    modal.classList.add('active');

    // Сбрасываем форму
    rsvpForm.reset();
});

// Закрытие модального окна по крестику
modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Закрытие модального окна по клику вне контента
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Закрытие модального окна по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

/* ============================================ */
/* 5. ПАРАЛЛАКС-ЭФФЕКТ ДЛЯ HERO-СЕКЦИИ         */
/* ============================================ */
const hero = document.getElementById('hero');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = hero.querySelector('.hero__content');

    // Параллакс: контент движется медленнее, чем скролл
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

/* ============================================ */
/* 6. ПЛАВНАЯ ПРОКРУТКА ПО ЯКОРЯМ              */
/* ============================================ */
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

/* ============================================ */
/* 7. ЭФФЕКТ ПРИ НАВЕДЕНИИ НА ЦВЕТОВУЮ ПАЛИТРУ */
/* ============================================ */
document.querySelectorAll('.dresscode__color').forEach(color => {
    color.addEventListener('click', () => {
        // Показываем название цвета во всплывающей подсказке
        const colorName = color.getAttribute('title');
        const tooltip = document.createElement('div');
        tooltip.textContent = colorName;
        tooltip.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--color-text);
            color: var(--color-cream);
            padding: 1rem 2rem;
            border-radius: 8px;
            font-family: var(--font-serif);
            font-size: 1.2rem;
            z-index: 999;
            animation: fadeIn 0.3s ease;
        `;
        document.body.appendChild(tooltip);
        setTimeout(() => tooltip.remove(), 1500);
    });
});

/* ============================================ */
/* 8. КОНСОЛЬНОЕ ПРИВЕТСТВИЕ                   */
/* ============================================ */
console.log('%c💍 Юсуф & Ситора 💍', 'font-size: 24px; color: #D4B896; font-family: serif;');
console.log('%cСпасибо, что заглянули в код! Мы будем рады видеть вас на нашей свадьбе! 🥂', 'font-size: 14px; color: #4A3F35;');