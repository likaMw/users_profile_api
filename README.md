# Карточки пользователей

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)

**Проект для портфолио** — веб-приложение для просмотра пользователей с загрузкой данных из открытого API.

---

### Главная страница

![Главная страница](screenshots/profiles.html.png)

### Страница профиля

![Профиль](screenshots/profile.html.png)

---

## 🚀 Демо-версия

Посмотреть работающее приложение:  
🔗 [GitHub Pages](https://[ваш-username].github.io/users-cards-project/)

---

## 📝 Описание проекта

Проект представляет собой веб-приложение для просмотра списка пользователей и детальной информации о каждом. Данные загружаются из открытого REST API [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

### Функциональность
- ✅ Загрузка и отображение списка пользователей
- ✅ Адаптивная сетка карточек (Grid + Flex)
- ✅ Детальная страница профиля для каждого пользователя
- ✅ Передача ID через URL-параметры
- ✅ Обработка ошибок загрузки
- ✅ Анимация при наведении на карточки

---

## 🛠 Технологии

| Технология | Описание |
|-----------|----------|
| **HTML5** | Семантическая структура страниц |
| **CSS3** | Flexbox, Grid, адаптив, анимации |
| **JavaScript (ES6+)** | Fetch API, работа с DOM, URLSearchParams |
| **REST API** | JSONPlaceholder для тестовых данных |
| **GitHub Pages** | Хостинг для демонстрации |

---

## 📁 Структура проекта

users_profile_api/
│
├── index.html # Главная страница (список пользователей)
├── profile.html # Страница профиля
├── css/
│ └── style_index.css # Стиль главной страницы
│ └── style_profile.css # Стиль страницы профиля
├── js/
│ ├── script.js # Логика главной страницы
│ └── profile.js # Логика страницы профиля
├── screenshots/ # Скриншоты для README
│ ├── index.html.png
│ └── profile.html.png
└── README.md # Документация

---

## 🚀 Установка и запуск

### Локальный запуск

1. **Клонировать репозиторий:**
   ```
   bash
   git clone https://github.com/likaMw/users_profile_api.git
   cd users_profile_api
   ```

2. **Открыть проект:**

- Откройте index.html в браузере
- Или используйте Live Server в VS Code

---

## 📞 Контакты

- **GitHub:** [likaMw](https://github.com/likaMw)
- **Telegram:** [@awoo_wo](https://t.me/awoo_wo)
- **Email:** matveevv951@gmail.com

---

Проект создан в учебных целях. Данные предоставлены [JSONPlaceholder](https://jsonplaceholder.typicode.com/).