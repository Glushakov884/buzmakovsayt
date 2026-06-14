# buzmakova.visual

Статический сайт портфолио с админкой и **SQLite** для хранения кейсов и контента страниц.

## Запуск с базой данных

1. Установите [Node.js](https://nodejs.org/) 18+.
2. В папке проекта выполните:

```bash
npm install
npm start
```

3. Откройте в браузере: [http://localhost:3000](http://localhost:3000)

Файл базы: `data/site.db`. При первом запуске таблицы создаются и заполняются данными из `cases-data.js` и `site-content-data.js`.

## API

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/health` | Проверка сервера и БД |
| GET/PUT | `/api/cases` | Список кейсов / сохранение |
| POST | `/api/cases/reset` | Сброс кейсов к умолчанию |
| GET/PUT | `/api/site-content` | Контент главной страницы |
| POST | `/api/site-content/reset` | Сброс контента |

Админка (`admin.html`) при работе через `npm start` сохраняет изменения в SQLite. Без сервера по-прежнему используется `localStorage` в браузере.

## Пересоздать данные в БД

```bash
npm run seed
```

С полной перезаписью:

```bash
node server/seed.js --force
```
