# Le Amizh — Backend (Express + MongoDB)

Runs on **http://localhost:5000**.

## Setup
Run these commands inside this `backend/` folder:

```bash
cp .env.example .env
```

Edit `.env`: set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (12+ characters). Keep `CLIENT_URL=http://localhost:5173`.

```bash
npm install --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Health check: http://localhost:5000/api/health
Admin login page: http://localhost:5173/auth

## API routes
- Public: `GET /api/health`, `GET /api/products`, `GET /api/products/:slug`, `GET /api/banners`, `POST /api/orders`, `POST /api/contact`
- Authentication: `POST /api/auth/login`
- Admin: `/api/admin/products`, `/api/admin/banners`, `/api/admin/reports`, `/api/admin/orders`
- Media upload: `POST /api/upload` (admin JWT required; multipart field `file`)
- Razorpay: `/api/payments/razorpay/order` and `/api/payments/razorpay/verify`

Uploaded media is stored in `uploads/`. Configure persistent storage when deploying. Never commit `.env`.
