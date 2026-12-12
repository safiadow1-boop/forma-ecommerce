# Forma Ecommerce – MERN E-commerce Application

Forma Ecommerce is a full-stack online shopping application built using the MERN stack (MongoDB, Express.js, React and Node.js).

It provides customers with a responsive shopping experience, product browsing, shopping cart management and customer account registration.

## Technologies Used

**Frontend**
- React
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database & Authentication**
- MongoDB
- JWT Authentication

## Features

- Responsive product storefront
- Product search
- Category filtering
- Product detail pages
- Shopping cart with quantity controls
- Customer registration and login
- JWT-based authentication
- Order creation for signed-in customers
- MongoDB product, user and order models
- Demo product seeder

##  Live Demo

**Frontend:** [Visit Forma Ecommerce](https://forma-ecommerce-1.onrender.com)

**Backend:** [API Deployment](https://forma-ecommerce-2.onrender.com)

##  Requirements

- Node.js 20+
- MongoDB local database or MongoDB Atlas

##  Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/safiadow1-boop/forma-ecommerce.git
cd forma-ecommerce
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and configure your MongoDB connection string and a strong JWT secret.

### 3. Install and run the backend

```bash
npm install
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Install and run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL displayed in your terminal, usually:

`http://localhost:5173`

##  Seed Demo Products

To populate the database with demo products:

```bash
cd backend
npm run seed
```

##  Security and Production Notes

This project is a learning starter and is not yet production-ready.

Before accepting real payments, additional improvements are required:

- Integrate a payment provider.
- Validate user inputs.
- Configure rate limiting and security headers.
- Use HTTPS.
- Review deployment secrets and CORS settings.

**Important:** The current demo checkout creates an order record but does not charge a payment method.

##  Developer

**Safi Abdikadir**

[GitHub Profile](https://github.com/safiadow1-boop)
