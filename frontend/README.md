# Le Amizh — Frontend (React + Vite)

Frontend runs on **http://localhost:5173**. The Express + MongoDB backend is in the sibling `backend/` folder.

## Setup
Run these commands inside this `frontend/` folder:

```bash
cp .env.example .env
npm install --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Open http://localhost:5173. The API URL is `http://localhost:5000/api` and is configured in `.env.example`.

Do not run `npm install` at the project root. Install frontend and backend dependencies separately.
