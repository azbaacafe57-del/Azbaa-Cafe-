# AZBAA Cafe - Premium Restaurant POS & Management Suite

Complete full-stack foundation for **AZBAA Cafe** (Fast Food & Cafe, Mardan, Pakistan) with modern black/red/white luxury UI and POS-first workflow.

## 1) Folder Structure

```text
.
├── frontend/                 # Next.js 15 + React + Tailwind + Framer Motion UI
│   ├── app/
│   │   ├── (auth)/login/
│   │   └── (dashboard)/      # dashboard, pos, orders, menu, customers, inventory, employees, reports, settings, online-ordering, kitchen, tables
│   ├── components/layout/    # Reusable shell + sidebar
│   └── lib/
├── backend/                  # Node.js + Express + PostgreSQL API
│   ├── src/
│   │   ├── config/ middleware/ controllers/ routes/ validators/
│   └── sql/                  # schema.sql + seed.sql
├── docs/
│   └── API.md
└── .env.example
```

## 2) Tech Stack
- Frontend: Next.js 15, React, Tailwind CSS, Framer Motion-ready architecture.
- Backend: Node.js, Express.js, JWT authentication, validation middleware.
- Database: PostgreSQL schema for users, menu, customers, and orders.
- Desktop Support: Electron.js can wrap `frontend` build in kiosk mode.

## 3) Installation Guide

### Prerequisites
- Node.js 20+
- PostgreSQL 15+

### Setup
```bash
cp .env.example .env
cd backend && npm install
cd ../frontend && npm install
```

### Database Setup
```bash
psql "$DATABASE_URL" -f backend/sql/schema.sql
psql "$DATABASE_URL" -f backend/sql/seed.sql
```

### Run Development
```bash
cd backend && npm run dev
cd frontend && npm run dev
```

## 4) Authentication
- JWT login endpoint with secure bcrypt password verification.
- Role model: `admin`, `cashier`, `staff`.
- Middleware included for route protection and RBAC.

## 5) Modules Implemented (Scaffold + Core)
- Login page.
- Dashboard KPI endpoint and page scaffolding.
- POS, orders, menu, customers, inventory, employees, reports, settings, online ordering, kitchen display, and tables pages scaffold.
- Menu and orders list APIs.

## 6) Production Roadmap Included
- Add complete CRUD for all modules.
- WebSocket notifications for live orders/stock alerts.
- PDF/Excel exports.
- AI forecast/recommendation service endpoints.
- Electron desktop shell integration and printer bridge.

## 7) Deployment Instructions

### Backend (Docker/VM)
1. Set environment variables from `.env.example`.
2. Run DB migrations (`schema.sql`) and seed data.
3. Start with `npm start` behind nginx.

### Frontend (Vercel or Node host)
1. Configure `NEXT_PUBLIC_API_URL`.
2. Build with `npm run build`.
3. Serve with `npm run start`.

## 8) Default Seed Users
- `admin@azbaa.cafe` / `Password@123`
- `cashier@azbaa.cafe` / `Password@123`

> Change all credentials and secrets before production.
