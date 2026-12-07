# Le Amizh — MERN Website (Frontend + Backend)

This single project contains two separate apps in one ZIP:

- `frontend/` — React + Vite website, runs on **5173**
- `backend/` — Express + MongoDB API, runs on **5000**

Port **8080 and 8081 are not used**.

## Requirements
- Node.js 20.19+ (Node 22 recommended)
- npm
- MongoDB Atlas account (or local MongoDB)

## 1. Start the backend first
Open Terminal:

```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and set:

- `MONGODB_URI` — your MongoDB connection string
- `JWT_SECRET` — a random secret with at least 32 characters
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` — your admin login

Then run:

```bash
npm install --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Backend health check: http://localhost:5000/api/health

Keep this terminal running.

## 2. Start the frontend
Open a **second Terminal** from the extracted project folder:

```bash
cd frontend
cp .env.example .env
npm install --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Open the website: **http://localhost:5173**

Keep this terminal running too.

## Folder structure

```text
Le-Amizh-MERN/
├── frontend/       # React website, pages, styles, images and videos
├── backend/        # Express API, MongoDB models, routes and uploads
└── README.md       # This setup guide
```

## Important
- Install dependencies separately inside `backend/` and `frontend/`. Do not run `npm install` in the project root.
- Backend must be running for live products, orders, admin login and uploads.
- Configure MongoDB in `backend/.env` before starting the backend.
- Add Razorpay keys to `backend/.env` to enable Razorpay payments.
- Never share `.env` files or commit secrets to Git.
