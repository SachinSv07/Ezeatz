# EZeatz - Quick Start Guide

## System Status

✅ Backend: Running on http://localhost:5000
✅ Frontend: Running on http://localhost:3000
✅ Database: MongoDB In-Memory (No installation required)

## What's Been Set Up

1. **Backend Server (Port 5000)**
   - Node.js + Express REST API
   - MongoDB In-Memory Database (no local MongoDB needed)
   - 20 menu items seeded
   - Admin user created

2. **Frontend Application (Port 3000)**
   - React + Vite
   - Tailwind CSS styling
   - Fully responsive design

## Admin Credentials

```
Username: admin
Password: admin123
```

## Access Points

### For Students (Users)
Open: http://localhost:3000

### For Admin (Cafeteria Staff)
Open: http://localhost:3000/admin/login

## Complete Test Flow

### Student Journey:
1. Open http://localhost:3000
2. Browse menu items (20 items across 5 categories)
3. Add items to cart (e.g., Masala Dosa, Coffee)
4. Click "View Cart"
5. Click "Proceed to Checkout"
6. Enter your name (e.g., "John Doe")
7. Click "Pay" button
8. Note your pickup code (e.g., "ABC12345")

### Admin Journey:
1. Open http://localhost:3000/admin/login
2. Login with: admin / admin123
3. See the new order in dashboard
4. Click "Mark as PREPARING"
5. Click "Mark as READY"
6. Click "Verify Pickup" button
7. Enter the pickup code
8. Click "Verify & Complete Order"

## Current Terminal Sessions

Terminal 1: Backend Server
- Location: c:\Users\vinay\EZeatz\Ezeatz\backend
- Command: npm run dev
- Status: Running

Terminal 2: Frontend Server
- Location: c:\Users\vinay\EZeatz\Ezeatz\frontend  
- Command: npm run dev
- Status: Running

## Features Implemented

✅ QR code ready (just scan to http://localhost:3000)
✅ Complete menu system with categories
✅ Shopping cart with add/remove
✅ Mock payment system
✅ Unique pickup code generation
✅ Real-time admin dashboard
✅ Order status management (PENDING → PREPARING → READY → COMPLETED)
✅ Pickup verification system
✅ One-time use pickup codes
✅ FIFO order queue
✅ Dashboard statistics

## API Endpoints Available

### Public
- GET /api/menu - Get all menu items
- POST /api/orders - Create order
- GET /api/orders/:id - Get order details

### Admin (Requires JWT Token)
- POST /api/admin/login - Admin login
- GET /api/admin/orders - Get all orders
- GET /api/admin/orders/queue - Get active orders
- PATCH /api/admin/orders/:id/status - Update order status
- POST /api/admin/verify-pickup - Verify pickup code
- GET /api/admin/stats - Get dashboard stats

## Database Schema

### Order Model
- Unique pickup code (8 characters)
- One-time use flag
- Status tracking
- Customer name
- Items array with quantities

### Menu Item Model
- Name, price, description
- Category (Breakfast, Lunch, Snacks, Beverages, Dinner)
- Availability flag

### Admin Model
- Username (hashed password)
- JWT authentication
- Role-based access

## No MongoDB Installation Required!

This project uses **mongodb-memory-server** which creates an in-memory MongoDB instance.
No need to install MongoDB separately - everything runs in memory for development.

## Stopping the Servers

To stop the servers, press `Ctrl + C` in each terminal window.

## Next Steps

The application is fully functional and ready for:
- QR code integration (generate QR pointing to localhost or deployed URL)
- Real payment gateway (Razorpay/Stripe)
- Production deployment (Vercel/Netlify for frontend, Render/Railway for backend)
- Real MongoDB Atlas connection for persistence

## Architecture Highlights

- Clean separation of concerns
- Feature-based folder structure
- Service layer for API calls
- JWT-based authentication
- Reusable React components
- RESTful API design
- Error handling middleware
- Input validation

---

**Built with:** React, Vite, Tailwind CSS, Node.js, Express, MongoDB, JWT

**Status:** Fully functional and ready for testing!
