# 🛍️ ShopEasy — Full-Stack E-Commerce App

React + Node.js + Express + MongoDB

---

## Project Structure

```
ecommerce/
├── backend/          ← Node.js + Express API
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/       (User, Product, Order)
│   ├── routes/       (auth, products, orders)
│   ├── server.js
│   ├── seed.js       ← Demo data loader
│   └── .env.example
└── frontend/         ← React app
    └── src/
        ├── context/  (AuthContext, CartContext)
        ├── utils/api.js
        ├── components/Navbar, ProductCard
        ├── pages/    (Home, Login, Register, Products,
        │              ProductDetail, Cart, Checkout,
        │              Orders, OrderDetail, AdminDashboard)
        ├── App.js
        └── App.css
```

---

## Prerequisites

- Node.js v18+
- MongoDB running locally on port 27017
  - Install: https://www.mongodb.com/try/download/community
  - Start: `mongod` or `brew services start mongodb-community`

---

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # Edit MONGO_URI / JWT_SECRET if needed
node seed.js               # Load demo products & users
npm run dev                # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start                  # Opens http://localhost:3000
```

---

## Demo Credentials

| Role  | Email                | Password |
|-------|----------------------|----------|
| Admin | admin@shop.com       | admin123 |
| User  | john@example.com     | user123  |

---

## Features

### Customer
- Browse & search products by name / category
- View product details, adjust quantity
- Add to cart (persists across refreshes)
- Register / Login
- Place orders with shipping address
- View order history & live status tracker

### Admin (⚙ Admin tab)
- Dashboard with stats (products, orders, revenue)
- Add / Edit / Delete products
- View all orders
- Update order status (pending → processing → shipped → delivered → cancelled)

---

## API Endpoints

### Auth
| Method | Endpoint            | Access  |
|--------|---------------------|---------|
| POST   | /api/auth/register  | Public  |
| POST   | /api/auth/login     | Public  |
| GET    | /api/auth/profile   | Private |

### Products
| Method | Endpoint            | Access  |
|--------|---------------------|---------|
| GET    | /api/products       | Public  |
| GET    | /api/products/:id   | Public  |
| POST   | /api/products       | Admin   |
| PUT    | /api/products/:id   | Admin   |
| DELETE | /api/products/:id   | Admin   |

### Orders
| Method | Endpoint              | Access  |
|--------|-----------------------|---------|
| POST   | /api/orders           | Private |
| GET    | /api/orders/my        | Private |
| GET    | /api/orders/:id       | Private |
| GET    | /api/orders           | Admin   |
| PUT    | /api/orders/:id/status| Admin   |

---

## Tech Stack

| Layer     | Tech                          |
|-----------|-------------------------------|
| Frontend  | React 18, React Router v6     |
| Styling   | Plain CSS (no framework)      |
| Backend   | Node.js, Express 4            |
| Database  | MongoDB + Mongoose            |
| Auth      | JWT + bcryptjs                |
| State     | React Context API             |
