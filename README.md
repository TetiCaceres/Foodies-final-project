# Foodies

## Про проєкт

Веб-застосунок із рецептами: пошук за категорією, інгредієнтом і регіоном, власні та улюблені
рецепти, підписки на інших користувачів. Фінальний командний проєкт курсів React + Node.js (GoIT).

У цьому репозиторії — backend (REST API). Frontend розробляється в окремому репозиторії:
[lord-of-the-recipes-front](https://github.com/TetiCaceres/lord-of-the-recipes-front).

## Технології

- **Backend:** Node.js, Express, TypeScript, PostgreSQL, Prisma, Swagger (OpenAPI)
- **Інфраструктура:** Docker Compose, GitHub Actions, Render

## Запуск локально

Потрібно: Node.js 20.19+, Docker Desktop.

```bash
git clone https://github.com/TetiCaceres/Foodies-final-project.git
cd Foodies-final-project
git checkout dev

npm run setup      # ставить залежності й створює .env з шаблонів
# впишіть ключі Cloudinary в backend/.env (отримайте в команди)
npm run db:setup   # запускає PostgreSQL, застосовує міграції, наповнює даними
npm run dev        # API на http://localhost:3000
```

Перевірка: http://localhost:3000/api/health, документація http://localhost:3000/api/docs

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

| Команда                     | Що робить                          |
| --------------------------- | ---------------------------------- |
| `npm run dev`               | запускає backend у режимі розробки |
| `npm run db:up` / `db:down` | запускає / зупиняє PostgreSQL      |
| `npm run db:reset`          | видаляє дані БД і запускає заново  |
| `npm run lint`              | перевірка ESLint                   |
| `npm run typecheck`         | перевірка типів TypeScript         |
| `npm run build`             | збірка проєкту                     |
| `npm run format`            | форматування Prettier              |

## Змінні оточення

Шаблон: `backend/.env.template`. Справжній `.env` не комітимо.

`FRONTEND_URL` — адреса фронтенду, з якої дозволені запити до API (CORS).

## Робота з Git

Див. [CONTRIBUTING.md](CONTRIBUTING.md).

## Посилання

- Репозиторій фронтенду:
  [lord-of-the-recipes-front](https://github.com/TetiCaceres/lord-of-the-recipes-front)
- Swagger: _буде після деплою_
- Frontend: _буде після деплою_

## Команда

- _додайте імена учасників_
