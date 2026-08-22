# Todo Backend - Neon + JWT Authentication

Express Todo API using Neon PostgreSQL and JWT authentication.

## Setup

1. Run `npm install`
2. Copy `.env.example` to `.env`
3. Put your Neon connection string in `DATABASE_URL`
4. Set a strong `JWT_SECRET`
5. Run `npm run dev`

The server creates the `users` and `tasks` tables automatically from `schema.sql`.

## Auth

POST `/api/auth/register`

```json
{"name":"Nick","email":"nick@example.com","password":"password123"}
```

POST `/api/auth/login`

```json
{"email":"nick@example.com","password":"password123"}
```

GET `/api/auth/me` requires `Authorization: Bearer <token>`.

## Tasks

All task routes require `Authorization: Bearer <token>`:

- GET `/api/tasks`
- GET `/api/tasks/:id`
- POST `/api/tasks`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`

Tasks are scoped to the authenticated user through `user_id`.
