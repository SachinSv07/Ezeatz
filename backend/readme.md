# EZeatz Backend

Node.js + Express REST API for the EZeatz cafeteria ordering system.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Ensure MongoDB is running

3. Seed the database:
```bash
node src/seed.js
```

4. Start the server:
```bash
npm run dev
```

Server runs on http://localhost:5000

## Environment Variables

Create a .env file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ezeatz
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## API Documentation

### Public Endpoints
- GET /api/menu - Get all menu items
- POST /api/orders - Create new order
- GET /api/orders/:id - Get order details

### Protected Endpoints (Admin)
- POST /api/admin/login - Admin login
- GET /api/admin/orders - Get all orders
- PATCH /api/admin/orders/:id/status - Update order status
- POST /api/admin/verify-pickup - Verify pickup code

## Default Admin
```
Username: admin
Password: admin123
```
