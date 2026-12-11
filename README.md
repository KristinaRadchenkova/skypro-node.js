# skypro-node.js

HTTP-сервер на Node.js, написанный только на встроенных модулях `http` и `fs`
(без Express и других фреймворков). Домашнее задание курса Skypro.

Сервер слушает `127.0.0.1:3003` и отвечает на запросы в зависимости от
query-параметров.

## Стек

- Node.js (проверено на v26.13.0)
- модули `http`, `fs`, `path` — стандартная библиотека
- `nodemon` 3.1.14 — автоперезапуск сервера в режиме разработки

## Структура проекта

```
skypro-node.js/
├── data/
│   └── users.json      данные, которые отдаёт запрос ?users
├── index.js            создание сервера и обработчик запроса
├── package.json        скрипты dev/start, devDependency nodemon
└── README.md
```

## Запуск

Установка зависимостей:

```bash
npm install
```

Режим разработки (nodemon перезапускает сервер при изменении файлов):

```bash
npm run dev
```

Обычный запуск без nodemon:

```bash
npm start
```

После запуска в консоли появится:

```
Сервер запущен по адресу http://127.0.0.1:3003
```

Скрипты в `package.json`:

```json
"scripts": {
  "dev": "nodemon index.js",
  "start": "node index.js"
}
```

## Обработчик запроса

| Запрос                 | Ответ                                 | Код |
| ---------------------- | ------------------------------------- | --- |
| `?hello=<name>`        | строка `Hello, <name>.`               | 200 |
| `?hello=` (без имени)  | строка `Enter a name`                 | 400 |
| `?users`               | JSON с содержимым `data/users.json`   | 200 |
| без параметров         | строка `Hello, World!`                | 200 |
| любые другие параметры | пустой ответ                          | 500 |

Текстовые ответы отдаются с `Content-Type: text/plain; charset=utf-8`,
JSON — с `application/json; charset=utf-8`.

Параметры разбираются через `new URL(req.url, 'http://127.0.0.1:3003')`,
файл читается асинхронно через `fs.readFile`.

## Примеры проверки

```bash
curl -i "http://127.0.0.1:3003/?hello=Kristina"
curl -i "http://127.0.0.1:3003/?hello="
curl -i "http://127.0.0.1:3003/?users"
curl -i "http://127.0.0.1:3003/"
curl -i "http://127.0.0.1:3003/?foo=bar"
```

Фактические ответы:

```
GET /?hello=Kristina  → 200  Hello, Kristina.
GET /?hello=          → 400  Enter a name
GET /?hello           → 400  Enter a name
GET /?users           → 200  [ { "id": 1, ... }, ... ]  (application/json)
GET /                 → 200  Hello, World!
GET /?foo=bar         → 500  (пустое тело)
```
