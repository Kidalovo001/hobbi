// PRICE FILTER //
let minPrice = 0;
let maxPrice = 5000;
let currentCategory = 'all';

// DATA //
const hobbies = [
    {
        id: 1,
        title: "Кулинария",
        description: "Готовьте вкусные блюда и экспериментируйте с рецептами",
        level: "Начальный",
        category: "cooking",
        ageRestriction: "14+",
        image: "photo/cooking.jpg",
        longDescription: "Кулинария - это искусство приготовления пищи. Вы можете научиться готовить разнообразные блюда, экспериментировать с ингредиентами и создавать свои собственные рецепты. Это хобби не только приносит удовольствие, но и позволяет радовать близких вкусной едой.",
        price:1000
    },
    {
        id: 2,
        title: "Чтение",
        description: "Путешествуйте в другие миры через страницы книг",
        level: "Начальный",
        category: "development",
        ageRestriction: "6+",
        image: "photo/reading.jpg",
        longDescription: "Чтение - это увлекательное путешествие в другие миры и эпохи. Вы можете погрузиться в захватывающие сюжеты, узнать что-то новое и развить свое воображение. Это хобби подходит для любого возраста и уровня подготовки.",
        price: 500
    },
    {
        id: 3,
        title: "Садоводство",
        description: "Выращивайте растения и создавайте зеленый оазис",
        level: "Средний",
        category: "nature",
        ageRestriction: "12+",
        image: "photo/gardening.jpg",
        longDescription: "Садоводство позволяет создавать красивые зеленые пространства и выращивать собственные растения. Вы можете начать с комнатных растений, а затем перейти к созданию сада на балконе или дачном участке. Это хобби учит терпению и заботе о природе.",
        price: 1500
    },
    {
        id: 4,
        title: "Танцы",
        description: "Двигайтесь в ритме музыки и выражайте себя через танец",
        level: "Средний",
        category: "sport",
        ageRestriction: "10+",
        image: "photo/dancing.jpg",
        longDescription: "Танцы - это прекрасный способ выразить себя через движение. Вы можете выбрать любой стиль: от классических бальных танцев до современных направлений. Это хобби улучшает физическую форму, координацию и поднимает настроение.",
        price: 1000
    },
    {
        id: 5,
        title: "Рисование",
        description: "Развивайте творческие способности через искусство живописи",
        level: "Начальный",
        category: "creativity",
        ageRestriction: "8+",
        image: "photo/paiting.jpg",
        longDescription: "Рисование позволяет выразить свои мысли и эмоции через искусство. Вы можете работать с различными материалами: карандашами, красками, пастелью. Это хобби развивает креативное мышление и помогает расслабиться после напряженного дня.",
        price: 500
    },
    {
        id: 6,
        title: "Гитара",
        description: "Научитесь играть на гитаре и создавайте музыку",
        level: "Средний",
        category: "music",
        ageRestriction: "12+",
        image: "photo/guitar.jpg",
        longDescription: "Игра на гитаре - одно из самых популярных музыкальных хобби. Вы можете научиться играть любимые песни, аккомпанировать себе при пении или даже сочинять собственную музыку. Это хобби развивает музыкальный слух и моторику пальцев.",
        price: 1500
    },
    {
        id: 7,
        title: "Йога",
        description: "Укрепляйте тело и разум через практики йоги",
        level: "Начальный",
        category: "sport",
        ageRestriction: "14+",
        image: "photo/yoga.jpg",
        longDescription: "Йога - это древняя практика, объединяющая тело, разум и дух. Вы можете начать с простых асан и постепенно осваивать более сложные позы. Это хобби улучшает гибкость, силу и помогает справляться со стрессом.",
        price: 1000
    },
    {
        id: 8,
        title: "Фотография",
        description: "Запечатляйте моменты и художественный взгляд",
        level: "Средний",
        category: "creativity",
        ageRestriction: "12+",
        image: "photo/photography.jpg",
        longDescription: "Фотография позволяет запечатлевать важные моменты и выражать свой взгляд на мир. Вы можете снимать на смартфон или профессиональную камеру, изучать композицию и обработку фотографий. Это хобби развивает художественное видение и внимание к деталям.",
        price: 1500
    },
    {
        id: 9,
        title: "Уход за кожей",
        description: "Научитесь правильно ухаживать за своей кожей",
        level: "Продвинутый",
        category: "beauty",
        ageRestriction: "16+",
        image: "photo/skincare.jpg",
        longDescription: "Уход за кожей - это важная часть заботы о себе. Вы можете изучить различные типы кожи, подобрать подходящие средства и создать собственную рутину. Это хобби помогает поддерживать здоровье и красоту кожи.",
        price: 1000
    },
    {
        id: 10,
        title: "Парикмахерское дело",
        description: "Освойте искусство создания причесок",
        level: "Средний",
        category: "beauty",
        ageRestriction: "16+",
        image: "photo/hairdressing.jpg",
        longDescription: "Парикмахерское дело позволяет создавать красивые прически и стрижки. Вы можете научиться работать с различными типами волос, осваивать техники стрижки и укладки. Это хобби может стать не только увлечением, но и профессией.",
        price: 1500
    },
    {
        id: 11,
        title: "Вязание",
        description: "Создавайте теплые и уютные вещи своими руками",
        level: "Средний",
        category: "creativity",
        ageRestriction: "12+",
        image: "photo/knitting.jpg",
        longDescription: "Вязание - это творческое хобби, которое позволяет создавать уникальные вещи: свитера, шарфы, шапки и многое другое. Вы можете работать с различными видами пряжи и осваивать разные техники вязания.",
        price: 1000
    },
    {
        id: 12,
        title: "Фитнес",
        description: "Укрепляйте здоровье и улучшайте физическую форму",
        level: "Начальный",
        category: "sport",
        ageRestriction: "14+",
        image: "photo/fitness.jpg",
        longDescription: "Фитнес включает в себя различные физические упражнения для укрепления здоровья и улучшения физической формы. Вы можете заниматься в зале или дома, выбирая подходящие именно вам виды тренировок.",
        price: 2000
    },
    {
        id: 13,
        title: "Бег",
        description: "Улучшайте выносливость и здоровье сердечно-сосудистой системы",
        level: "Начальный",
        category: "sport",
        ageRestriction: "12+",
        image: "photo/running.jpg",
        longDescription: "Бег - это доступный и эффективный вид спорта, который помогает улучшить физическую форму, снять стресс и укрепить здоровье. Вы можете бегать в парке, на стадионе или использовать беговую дорожку.",
        price: 500
    },
    {
        id: 14,
        title: "Плавание",
        description: "Развивайте все группы мышц без нагрузки на суставы",
        level: "Начальный",
        category: "sport",
        ageRestriction: "6+",
        image: "photo/swimming.jpg",
        longDescription: "Плавание - это идеальный вид спорта для развития выносливости и укрепления мышц. Оно подходит для людей любого возраста и уровня подготовки, так как вода снижает нагрузку на суставы.",
        price: 1500
    },
    {
        id: 15,
        title: "Велоспорт",
        description: "Исследуйте окрестности и улучшайте физическую форму",
        level: "Начальный",
        category: "sport",
        ageRestriction: "10+",
        image: "photo/cycling.jpg",
        longDescription: "Велоспорт сочетает в себе физическую активность и возможность исследовать новые места. Вы можете кататься по городу, паркам или заниматься на велотренажере дома.",
        price: 1990
    },
    {
        id: 16,
        title: "Бокс",
        description: "Развивайте силу, скорость и координацию движений",
        level: "Средний",
        category: "sport",
        ageRestriction: "16+",
        image: "photo/boxing.jpg",
        longDescription: "Бокс - это не только боевое искусство, но и отличная кардиотренировка. Он развивает реакцию, выносливость и помогает снять стресс.",
        price: 1400
    },
    {
        id: 17,
        title: "Медитация",
        description: "Научитесь управлять стрессом и улучшайте ментальное здоровье",
        level: "Начальный",
        category: "sport",
        ageRestriction: "12+",
        image: "photo/meditation.jpg",
        longDescription: "Медитация помогает снизить стресс, улучшить концентрацию и общее психическое состояние. Вы можете практиковать различные техники медитации для достижения гармонии и спокойствия.",
        price: 1800
    },
    {
        id: 18,
        title: "Пилатес",
        description: "Укрепляйте мышцы кора и улучшайте осанку",
        level: "Начальный",
        category: "sport",
        ageRestriction: "14+",
        image: "photo/pilates.jpg",
        longDescription: "Пилатес focuses на развитии силы корпуса, гибкости и осознанности тела. Это отличная система упражнений для rehabilitation и общего укрепления организма.",
        price: 3000
    },

    {
        id: 19,
        title: "Маникюр",
        description: "Освойте искусство ухода за ногтями",
        level: "Средний",
        category: "beauty",
        ageRestriction: "14+",
        image: "photo/manicure.jpg",
        longDescription: "Маникюр - это творческий процесс ухода за ногтями и кожей рук. Вы можете научиться делать классический маникюр, наращивание ногтей или создавать сложные дизайны.",
        price: 3000
    },
    {
        id: 20,
        title: "СПА-процедуры",
        description: "Научитесь создавать расслабляющие процедуры дома",
        level: "Средний",
        category: "beauty",
        ageRestriction: "16+",
        image: "photo/spa.jpg",
        longDescription: "СПА-процедуры включают различные техники релаксации и ухода за телом. Вы можете освоить массаж, обертывания, скрабирование и другие процедуры для домашнего спа.",
        price: 4500
    },
    {
        id: 21,
        title: "Стилистика",
        description: "Научитесь создавать гармоничные образы",
        level: "Средний",
        category: "beauty",
        ageRestriction: "16+",
        image: "photo/styling.jpg",
        longDescription: "Стилистика - это искусство создания гармоничных образов. Вы можете научиться подбирать одежду, аксессуары и макияж, учитывая тип фигуры, цветотип и индивидуальные особенности.",
        price: 3500
    },
    {
        id: 22,
        title: "Косметология",
        description: "Изучите профессиональный уход за кожей",
        level: "Продвинутый",
        category: "beauty",
        ageRestriction: "18+",
        image: "photo/cosmetology.jpg",
        longDescription: "Косметология включает глубокое изучение кожи, ее заболеваний и методов ухода. Вы можете научиться проводить профессиональные процедуры и подбирать эффективные косметические средства.",
        price: 4000
    },
    {
        id: 23,
        title: "Ароматерапия",
        description: "Используйте силу эфирных масел для здоровья и красоты",
        level: "Средний",
        category: "beauty",
        ageRestriction: "14+",
        image: "photo/aromatherapy.jpg",
        longDescription: "Ароматерапия - это использование натуральных эфирных масел для улучшения физического и эмоционального состояния. Вы можете научиться создавать собственные смеси масел для различных целей.",
        price: 2200
    },
    {
        id: 24,
        title: "Макияж",
        description: "Освойте искусство визажа и создания образов",
        level: "Средний",
        category: "beauty",
        ageRestriction: "14+",
        image: "photo/makeup.jpg",
        longDescription: "Макияж позволяет подчеркнуть natural красоту и создавать различные образы. Вы можете научиться техникам нанесения макияжа для разных случаев и типов внешности.",
        price: 2600
    }
];

// STATE //
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// DOM //
document.addEventListener('DOMContentLoaded', () => {

    const navItems = document.querySelectorAll('.nav-item');
    const hobbyGrids = document.querySelectorAll('.hobbies-grid');
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');

    const registrationModal = document.getElementById('registrationModal');
    const closeModal = document.getElementById('closeModal');
    const registrationForm = document.getElementById('registrationForm');

    const scrollToTopBtn = document.getElementById('scrollToTop');
    const priceSlider = document.getElementById('priceSlider');
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');

    updateAuthUI();

    // PRICE SLIDER //
    if (priceSlider && priceMin && priceMax) {
        // Инициализация значений
        priceMin.textContent = minPrice;
        priceMax.textContent = maxPrice;
        priceSlider.value = maxPrice;

        priceSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value, 10);
            minPrice = 0;
            maxPrice = value;
            priceMin.textContent = minPrice;
            priceMax.textContent = maxPrice;
            renderHobbies(currentCategory);
        });
    }

    renderHobbies();

    // NAVIGATION //
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const category = item.dataset.category;
            renderHobbies(category);
        });
    });

    // SEARCH //
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keydown', e => {
            if (e.key === 'Enter') performSearch();
        });
    }

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            renderHobbies(currentCategory);
            return;
        }

        hobbyGrids.forEach(grid => {
            grid.innerHTML = '';
            const categoryId = grid.parentElement.id;

            const filtered = hobbies.filter(h => {
                // Фильтр по поисковому запросу
                const titleMatch = h.title.toLowerCase().includes(query);
                // Фильтр по категории
                const categoryMatch = mapCategory(categoryId).includes(h.category);
                // Фильтр по цене
                const price = Number(h.price);
                const priceMatch = price >= minPrice && price <= maxPrice;
                
                return titleMatch && categoryMatch && priceMatch;
            });

            if (filtered.length === 0) {
                grid.innerHTML = '<p class="no-hobbies">Хобби не найдены</p>';
                return;
            }

            filtered.forEach(h => grid.appendChild(createCard(h)));
        });
    }

    // REGISTRATION //
    document.body.addEventListener('click', e => {
        if (e.target.id === 'registerBtn') {
            registrationModal.style.display = 'flex';
        }
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            registrationModal.style.display = 'none';
        });
    }

    window.addEventListener('click', e => {
        if (e.target === registrationModal) {
            registrationModal.style.display = 'none';
        }
    });

    if (registrationForm) {
        registrationForm.addEventListener('submit', e => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            currentUser = { name, email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));

            registrationModal.style.display = 'none';
            registrationForm.reset();
            updateAuthUI();
        });
    }

    // SCROLL TO TOP //
    if (scrollToTopBtn) {
        scrollToTopBtn.style.display = 'none';

        window.addEventListener('scroll', () => {
            scrollToTopBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // FUNCTIONS //
    function renderHobbies(category = 'all') {
        currentCategory = category;
        hobbyGrids.forEach(grid => {
            grid.innerHTML = '';
            const categoryId = grid.parentElement.id;

            const filtered = hobbies.filter(h => {
                // Фильтр по категории
                if (!mapCategory(categoryId).includes(h.category)) return false;
                if (category !== 'all' && h.category !== category) return false;
                
                // Фильтр по цене
                const price = Number(h.price);
                const priceMatch = price >= minPrice && price <= maxPrice;
                return priceMatch;
            });

            if (filtered.length === 0) {
                grid.innerHTML = '<p class="no-hobbies">Хобби не найдены</p>';
            } else {
                filtered.forEach(h => grid.appendChild(createCard(h)));
            }
        });
    }

    function createCard(hobby) {
        const card = document.createElement('div');
        card.className = 'hobby-card';
    
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const isFavorite = favorites.some(f => f.id === hobby.id);
    
        card.innerHTML = `
            <div class="favorite-heart ${isFavorite ? 'favorite' : ''}" title="В избранное">❤</div>
    
            <img src="${hobby.image}" alt="${hobby.title}" class="hobby-img">
    
            <h4 class="hobby-title">${hobby.title}</h4>
            <p class="hobby-description">${hobby.description}</p>
    
            <span class="hobby-level level-${hobby.level.toLowerCase()}">
                ${hobby.level}
            </span>
            
            <span class="hobby-price">${hobby.price} ₽</span>
    
            <button class="details-btn">Подробнее</button>
        `;
    
        // ❤️ Клик по сердечку
        const heart = card.querySelector('.favorite-heart');
        heart.addEventListener('click', e => {
            e.stopPropagation();
            toggleFavorite(hobby, heart);
        });
    
        // Подробнее
        card.querySelector('.details-btn').addEventListener('click', () => {
            window.location.href = `hobby.html?id=${hobby.id}`;
        });
    
        return card;
    }
    
    

    function mapCategory(sectionId) {
        const map = {
            creativity: ['music', 'cooking', 'development', 'nature'],
            sport: ['sport'],
            beauty: ['beauty']
        };
        return map[sectionId] || [];
    }
    document.addEventListener('click', e => {
        if (e.target.classList.contains('user-name')) {
            e.target.nextElementSibling.classList.toggle('show');
        }
    });
    
   
});
function updateAuthUI() {
    const auth = document.querySelector('.auth-buttons');
    if (!auth) return;

    auth.innerHTML = currentUser
        ? `
        <div class="user-profile">
            <span class="user-name">👤 ${currentUser.name}</span>
            <div class="user-dropdown">
                <a href="profile.html">Профиль</a>
                <a href="#" id="logoutBtn">Выйти</a>
            </div>
        </div>
        `
        : `<button class="btn btn-primary" id="registerBtn">Зарегистрироваться</button>`;
}
// REGISTRATION MODAL //
document.addEventListener('click', function (e) {

    // Открыть модалку регистрации
    if (e.target && e.target.id === 'registerBtn') {
        const modal = document.getElementById('registrationModal');
        if (modal) modal.style.display = 'flex';
    }

    // Закрыть модалку
    if (e.target && e.target.id === 'closeModal') {
        const modal = document.getElementById('registrationModal');
        if (modal) modal.style.display = 'none';
    }

});

// Безопасная регистрация
document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'registrationForm') {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const birthInput = document.getElementById('birthdate');

        if (!nameInput || !emailInput || !birthInput) return;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const birthdate = birthInput.value;

        if (!name || !email || !birthdate) {
            alert('Заполните все поля');
            return;
        }

        currentUser = { name, email, birthdate };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        const modal = document.getElementById('registrationModal');
        if (modal) modal.style.display = 'none';

        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }
    }
});
function toggleFavorite(hobby, heartEl) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    const index = favorites.findIndex(f => f.id === hobby.id);

    if (index === -1) {
        favorites.push(hobby);
        heartEl.classList.add('favorite');
    } else {
        favorites.splice(index, 1);
        heartEl.classList.remove('favorite');
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
}
