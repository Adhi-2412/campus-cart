# CampusCart - Online Shopping Portal

**Final Year Project | B.Tech Computer Science**

A simple multi-vendor e-commerce web application where customers can browse products, add items to cart, and place orders. Vendors can register their shop and manage products. Admin can approve stores and manage the platform.

> Similar concept to GoCart but built as a traditional 3-tier application (Frontend + Backend + Database).

---

## Team Members

| Name | Roll No | Role |
|------|---------|------|
| Adhithiyan | 21CS001 | Backend & Database |
| Member 2 | 21CS002 | Frontend |
| Member 3 | 21CS003 | Testing & Documentation |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Auth | JWT (JSON Web Token) |

---

## Features

- User Registration & Login
- Browse products by category
- Shopping cart (add/remove items)
- Place order with delivery address
- Vendor: Register store, add/edit products
- Admin: View all orders, manage products
- Order history for customers

---

## Project Structure

```
campus-cart/
├── frontend/       # React application (Port 5173)
├── backend/        # Express REST API (Port 5000)
└── database/       # MySQL schema and sample data
```

---

## Setup Instructions

### Prerequisites

- Node.js (v18 or above)
- MySQL (XAMPP / WAMP / standalone MySQL server)

### 1. Database Setup

1. Start MySQL server
2. Open phpMyAdmin or MySQL CLI
3. Run the SQL files in order:

```sql
-- Create database and tables
source database/schema.sql

-- Insert sample data
source database/seed.sql
```

Or copy-paste contents of `database/schema.sql` and `database/seed.sql` into phpMyAdmin SQL tab.

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file (copy from `.env.example`):

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=campus_cart
JWT_SECRET=mysecretkey123
```

Start the server:

```bash
npm start
```

Backend runs at: http://localhost:5000

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Default Login Credentials (after seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@campus.edu | admin123 |
| Customer | user@campus.edu | user123 |
| Vendor | vendor@campus.edu | vendor123 |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Add product (vendor/admin) |
| GET | /api/cart | Get user cart |
| POST | /api/cart | Add item to cart |
| DELETE | /api/cart/:productId | Remove from cart |
| POST | /api/orders | Place order |
| GET | /api/orders | Get user orders |

---

## ER Diagram (Conceptual)

```
Users ----< Stores ----< Products
  |                        |
  |                        v
  +----< Cart Items    Order Items >---- Orders
```

---

## Screenshots

_Add screenshots here after running the project_

---

## Future Scope

- Payment gateway integration (Razorpay)
- Email notifications
- Product reviews and ratings
- Image upload for products

---

## References

- GoCart (reference project)
- Express.js Documentation
- React Documentation

---

**Submitted to:** Department of Computer Science  
**Academic Year:** 2025-2026
