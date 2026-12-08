# Foodies

## Про проєкт

Веб-застосунок із рецептами: пошук за категорією, інгредієнтом і регіоном, власні та улюблені
рецепти, підписки на інших користувачів. Фінальний командний проєкт курсів React + Node.js (GoIT).

## Технології

- **Frontend:** React, Vite, Redux Toolkit, React Router, Formik + Yup, Axios
- **Backend:** Node.js, Express, PostgreSQL, Swagger (OpenAPI)
- **Інфраструктура:** Docker Compose, GitHub Actions, GitHub Pages, Render

## Запуск локально

## Запуск локально

Потрібно: Node.js 20.19+, Docker Desktop.

```bash
git clone https://github.com/TetiCaceres/Foodies-final-project.git
cd Foodies-final-project
git checkout dev

npm run setup      # ставить залежності й створює .env з шаблонів
# впишіть ключі Cloudinary в backend/.env (отримайте в команди)
npm run db:setup   # запускає PostgreSQL, застосовує міграції, наповнює даними
npm run dev        # frontend :5173, backend :3000
```

Перевірка: http://localhost:5173, http://localhost:3000/api/health, документація
http://localhost:3000/api/docs

## База даних

PostgreSQL у Docker (порт 5433), доступ через Prisma ORM.

| Команда                                               | Що робить                                           |
| ----------------------------------------------------- | --------------------------------------------------- |
| `npm run db:up`                                       | запускає PostgreSQL                                 |
| `npm run db:setup`                                    | БД + міграції + seed з `backend/data/*.csv`         |
| `npm run db:seed`                                     | повторно наповнює даними (безпечно, дублів не буде) |
| `npm run db:reset`                                    | видаляє БД разом із даними                          |
| `npm run prisma:migrate -w backend -- --name <назва>` | нова міграція після зміни `schema.prisma`           |

Версію Prisma не оновлюйте без обговорення з командою (зафіксовано 7.x).

## Корисні команди

| Команда                     | Що робить                         |
| --------------------------- | --------------------------------- |
| `npm run dev`               | запускає frontend і backend       |
| `npm run db:up` / `db:down` | запускає / зупиняє PostgreSQL     |
| `npm run db:reset`          | видаляє дані БД і запускає заново |
| `npm run lint`              | перевірка ESLint                  |
| `npm run build`             | збірка проєкту                    |
| `npm run format`            | форматування Prettier             |

## Змінні оточення

Шаблони: `backend/.env.template`, `frontend/.env.template`. Справжні `.env` не комітимо.

## Робота з Git

Див. [CONTRIBUTING.md](CONTRIBUTING.md).

## Посилання

- Swagger: _буде після деплою_
- Frontend: _буде після деплою_

## Команда

- _додайте імена учасників_
