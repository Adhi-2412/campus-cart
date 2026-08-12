# CampusCart - Online Shopping Portal

A simple multi-vendor e-commerce web application where customers can browse products, add items to cart, and place orders. Vendors can register their shop and manage products. Admin can approve stores and manage the platform.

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
'''
---

## Future Scope

- Payment gateway integration (Razorpay)
- Email notifications
- Product reviews and ratings
- Image upload for products

---

