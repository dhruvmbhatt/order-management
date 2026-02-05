# Order Management (Food Delivery) — Minimal Implementation

This repository contains a small order management feature with a backend (Express) and frontend (React + Vite).

## Backend
- Folder: `backend`
- API:
  - `GET /menu` — list menu items
  - `POST /orders` — create an order
  - `GET /orders/:id` — fetch order
  - `PATCH /orders/:id/status` — set status index (admin/test)
  - `GET /orders/:id/events` — SSE for status updates (simulated)
- Run:
```bash
cd backend
npm install
npm start
# or for dev:
npm run dev
# tests
npm test
```

## Frontend
- Folder: `frontend`
- Uses Vite + React. API calls are proxied to backend via `/api/*`.
- Run:
```bash
cd frontend
npm install
npm run dev
# tests
npm test
```

## Notes
- SSE endpoint simulates status changes every 5 seconds until "Delivered".
- Data is stored in-memory (non-persistent) for simplicity.
- Tests cover backend endpoints and a basic frontend component.
