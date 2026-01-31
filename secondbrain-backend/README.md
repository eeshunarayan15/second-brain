# Second Brain — Backend

This service implements the API for Second Brain using Node.js and TypeScript.

## Quick start

```bash
cd secondbrain-backend
npm install
# development (example):
npm run dev
# build
npm run build
# start (production)
npm start
```

## Environment

- Create a `.env` file from `.env.example` (do not commit `.env`).
- Common env vars (examples):
  - `PORT` — server port
  - `MONGO_URI` — MongoDB connection string
  - `JWT_SECRET` — auth signing secret

## API

- Document key routes here (or link to API docs). Example: `POST /api/auth/signin`, `GET /api/content`.

## Tests

- Run tests (if present): `npm test`.

## Deployment

- Build and deploy the output from `npm run build`. Use your preferred Node host or containerize the app.
