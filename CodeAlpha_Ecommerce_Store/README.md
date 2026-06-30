# CodeAlpha_Ecommerce_Store

A full-stack e-commerce store built for the CodeAlpha Full Stack Development internship (Task 1).

**Stack:** React (Vite) · Express.js · MongoDB · JWT authentication

## Features

- Product catalog with search and category filtering
- Product detail pages
- Shopping cart (persisted in browser storage)
- User registration & login (JWT-based auth)
- Mock checkout / order processing (no real payment gateway — orders are marked paid automatically)
- Order history for logged-in users
- Admin role: create, edit, delete products; view all orders and update order status

## Project structure

```
CodeAlpha_Ecommerce_Store/
├── backend/          Express + MongoDB API
│   ├── config/        DB connection + seed script
│   ├── controllers/    Route handler logic
│   ├── middleware/     Auth (JWT) + error handling
│   ├── models/         Mongoose schemas (User, Product, Order)
│   ├── routes/          API routes
│   └── server.js        App entry point
└── frontend/         React (Vite) client
    └── src/
        ├── components/   Reusable UI (Navbar, ProductCard, Admin panels, route guards)
        ├── context/       Auth + Cart state (React Context)
        ├── pages/         Route-level pages
        └── utils/api.js   Axios instance with JWT interceptor
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally, or a free MongoDB Atlas cluster

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your `MONGO_URI` and a `JWT_SECRET` (any long random string).

Seed the database with sample products and demo accounts:

```bash
npm run seed
```

This creates:
- **Admin login:** `admin@codealpha.test` / `admin123`
- **User login:** `user@codealpha.test` / `user1234`
- 8 sample products across 5 categories

Start the API server:

```bash
npm run dev
```

API runs at `http://localhost:5000`.

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

App runs at `http://localhost:5173`.

## How the pieces fit together

- **Auth:** Register/login returns a JWT, stored in `localStorage`. Every API request automatically attaches it via an Axios interceptor (`frontend/src/utils/api.js`). The backend's `protect` middleware verifies it; `admin` middleware additionally checks `role === 'admin'`.
- **Cart:** Lives in React Context (`CartContext.jsx`) and persists to `localStorage`, so it survives page refreshes without needing a backend cart model.
- **Checkout:** On "Place order," the cart items are sent to `POST /api/orders`. The backend re-fetches each product server-side (never trusts client-sent prices), checks stock, decrements it, and creates the order. Since this is a demo with no real payment gateway, the order is marked `isPaid: true` immediately.
- **Admin:** Routes guarded client-side by `AdminRoute` (redirects non-admins) and server-side by the `admin` middleware (the real enforcement — client-side guards are just UX).

## API reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Log in, get JWT |
| GET | `/api/auth/profile` | Private | Get own profile |
| PUT | `/api/auth/profile` | Private | Update own profile |
| GET | `/api/products` | Public | List products (`?keyword=&category=&page=`) |
| GET | `/api/products/categories` | Public | List distinct categories |
| GET | `/api/products/:id` | Public | Get one product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | Private | Place an order (mock checkout) |
| GET | `/api/orders/myorders` | Private | Own order history |
| GET | `/api/orders/:id` | Private | Get one order (owner or admin) |
| GET | `/api/orders` | Admin | List all orders |
| PUT | `/api/orders/:id/status` | Admin | Update order status |

## Notes for submission

- Rename the repo to `CodeAlpha_ProjectName` per the internship instructions (e.g. `CodeAlpha_Ecommerce_Store`) when pushing to GitHub.
- This uses **mock checkout** — no real payment gateway is integrated, by design for this build. If you want real payments later, Stripe's test mode would slot into `orderController.js`'s `createOrder` function.
- The demo admin/user passwords in the seed script are for local testing only — change or remove them before deploying anywhere public.
