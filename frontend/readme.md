# EZeatz Frontend

React + Vite application for the EZeatz cafeteria ordering system.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

Application runs on http://localhost:3000

## Features

### User Side
- Browse menu by category
- Add items to cart
- Checkout and payment simulation
- Receive unique pickup code
- View order status

### Admin Side
- Login dashboard
- Real-time order queue
- Order status management
- Pickup code verification
- Statistics and analytics

## Routes

- / - Menu page
- /cart - Shopping cart
- /checkout - Checkout page
- /order-success/:orderId - Order confirmation
- /admin/login - Admin login
- /admin/dashboard - Admin dashboard

## Build for Production

```bash
npm run build
```

Output will be in the `dist` folder.
