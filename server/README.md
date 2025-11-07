# SystemSchool Server

This directory contains the Express.js backend for the SystemSchool platform. The structure is organized by responsibility to keep the codebase maintainable as the application grows.

- `config/` – Shared configuration helpers (database, JWT, caching, etc.).
- `db/` – Database migrations, seeders, and query helpers for PostgreSQL.
- `routes/` – Route definitions grouped by domain area (auth, academics, finance, communications).
- `controllers/` – Express controllers that translate HTTP requests into service calls.
- `services/` – Business logic responsible for interacting with the data layer.
- `middlewares/` – Reusable middleware (authentication, validation, logging).
- `utils/` – Utility functions and shared helpers.
- `tests/` – Unit and integration tests for backend functionality.
- `logs/` – Placeholder for runtime log files (ignored by Git).

Install dependencies and start the server once implementation begins:

```bash
npm install
npm run dev
```
