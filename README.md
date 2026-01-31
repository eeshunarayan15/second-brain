# Second Brain

Monorepo containing the backend and frontend for the Second Brain project.

## Repo layout

- `secondbrain-backend/` — Node + TypeScript backend (API, auth, data models)
- `secondbrain-frontend/` — Vite + React + TypeScript frontend

## Quick start (development)

Prerequisites: Node.js (LTS), npm or yarn.

Run backend and frontend in separate terminals:

```bash
# Backend
cd secondbrain-backend
npm install
npm run dev

# Frontend
cd secondbrain-frontend
npm install
npm run dev
```

## Environment

- Keep secrets out of source control. Use `.env` files per project and add values to `.env.example` if present.

## CI / Deployment

- Build artifacts (e.g. `dist/`, `.vite/`) are not committed. Configure CI to build each project separately and deploy to appropriate hosting.

## Documentation

- See `secondbrain-backend/README.md` and `secondbrain-frontend/README.md` for project-specific instructions.

## Contributing

- Please follow code style and open PRs against `main` (or the branch your team uses). Put shared guidelines in this root README.

## License

- Add license details here (e.g., MIT).
