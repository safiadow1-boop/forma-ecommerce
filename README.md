# MERN Commerce

A starter ecommerce application built with MongoDB, Express, React and Node.js.

## Requirements
- Node.js 20+
- A MongoDB database (local MongoDB or MongoDB Atlas)

## 1. Configure the backend
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and add your MongoDB connection string and a long JWT secret.

## 2. Install and run the backend
```bash
npm install
npm run dev
```
The API runs at http://localhost:5000.

## 3. Install and run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Features
- Responsive product storefront
- Product search and category filtering
- Product detail view
- Shopping cart with quantity controls
- Registration and login with JWT authentication
- Order creation for signed-in customers
- MongoDB product, user and order models
- Demo product seeder

## Seed demo products
With the backend configured:
```bash
cd backend
npm run seed
```

## Important
This is a learning starter, not a production-ready store. Before taking real payments, add a payment provider, validate all inputs, configure rate limiting and security headers, use HTTPS, and review deployment secrets/CORS settings. The demo checkout creates an order record but does not charge a payment method.
