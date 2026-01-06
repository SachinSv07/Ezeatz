# EZeatz - QR-Based College Cafeteria Ordering System

Modern web app to scan a QR, browse the cafeteria menu, place an order, and hand over a pickup code to collect food. Built for a smooth demo-ready experience.

## Project Structure

```
EZeatz/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── models/      # MongoDB models (User, Order, MenuItem, Admin)
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Auth and error handling
│   │   ├── server.js    # Main server file
│   │   └── seed.js      # Database seeder
│   ├── package.json
│   └── .env            # Environment variables
│
├── frontend/            # React + Vite
│   ├── src/
│   │   ├── features/
│   │   │   ├── user/   # User pages (Menu, Cart, Checkout, Success)
│   │   │   └── admin/  # Admin pages (Login, Dashboard)
│   │   ├── shared/
│   │   │   ├── services/    # API services
│   │   │   └── components/  # Reusable components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Tech Stack

### Frontend
- React 18, React Router v6, Axios
- Vite + Tailwind CSS

### Backend
- Node.js, Express.js
- MongoDB + Mongoose (falls back to in-memory for quick demos)
- JWT Authentication, bcryptjs, nanoid for pickup codes

## Features

### User Flow
1. Open menu via QR code scan
2. Browse food items by category
3. Add items to cart
4. Checkout with name
5. Simulate payment
6. Receive unique pickup code
7. View order status
8. Collect order when ready

### Admin Flow
1. Login to dashboard
2. View real-time order queue (FIFO)
3. See statistics (orders, revenue)
4. Update order status:
   - PENDING → PREPARING → READY → COMPLETED
5. Verify pickup code
6. Mark orders as completed

## How to Run Locally

### Prerequisites
- Node.js v18+
- Optional: MongoDB URI. If omitted, an in-memory DB is used (great for demos; resets on restart).

### Backend
```bash
cd backend
npm install
# .env (example)
PORT=5000
MONGO_URI=mongodb://localhost:27017/ezeatz
JWT_SECRET=change_me
NODE_ENV=development
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev -- --host
```

Visit the printed Vite URL (e.g., http://localhost:3000 or 3001). API is at http://localhost:5000 by default.

## Default Admin Credentials

```
Username: admin
Password: admin123
```

## Known Limitations
- Payment is mocked (always SUCCESS).
- In-memory DB is used when no MONGO_URI is provided; data resets on restart.
- No production deployment config included.

## API Endpoints

### Menu Routes
- GET /api/menu - Get all menu items
- GET /api/menu/:id - Get single menu item
- POST /api/menu - Create menu item (for seeding)
- PATCH /api/menu/:id - Update menu item availability

### Order Routes (User)
- POST /api/orders - Create new order
- GET /api/orders/:id - Get order by ID
- GET /api/orders/code/:pickupCode - Get order by pickup code

### Admin Routes
- POST /api/admin/login - Admin login
- GET /api/admin/orders - Get all orders (with filter)
- GET /api/admin/orders/queue - Get active order queue
- PATCH /api/admin/orders/:id/status - Update order status
- POST /api/admin/verify-pickup - Verify pickup code
- GET /api/admin/stats - Get dashboard statistics

## Data Models

### Order
```javascript
{
  items: [{ menuItemId, name, price, quantity }],
  totalAmount: Number,
  status: 'PENDING' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED',
  pickupCode: String (unique, 8 characters),
  isPickupCodeUsed: Boolean,
  customerName: String,
  paymentStatus: 'SUCCESS',
  createdAt: Date
}
```

### MenuItem
```javascript
{
  name: String,
  price: Number,
  description: String,
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Beverages' | 'Dinner',
  available: Boolean,
  imageUrl: String
}
```

### Admin
```javascript
{
  username: String (unique),
  password: String (hashed),
  name: String,
  role: String
}
```

## Usage

### For Students (Users)

1. Scan QR code or open http://localhost:3000
2. Browse menu and filter by category
3. Add items to cart
4. Click "View Cart"
5. Review cart and click "Proceed to Checkout"
6. Enter your name
7. Click "Pay" (simulated payment)
8. Save your pickup code
9. Wait for order status to change to READY
10. Show pickup code at counter

### For Cafeteria Staff (Admin)

1. Open http://localhost:3000/admin/login
2. Login with admin credentials
3. View order queue in real-time
4. Click "Mark as PREPARING" when you start making the order
5. Click "Mark as READY" when order is complete
6. When student arrives, click "Verify Pickup"
7. Enter or select pickup code
8. Click "Verify & Complete Order"
9. Hand over the food

## Key Features

### Pickup Code System
- Unique 8-character alphanumeric codes
- One-time use only
- Cannot be reused after verification
- Order must be in READY status to verify

### Real-time Updates
- Admin dashboard refreshes every 5 seconds
- Automatic order queue sorting (FIFO)
- Live statistics on dashboard

### Order Status Flow
```
PENDING → PREPARING → READY → COMPLETED
```

### Payment
- Mock payment system (always succeeds)
- Ready for real payment gateway integration
- Payment status tracked in order

## Security

- JWT-based admin authentication
- Password hashing with bcryptjs
- Protected admin routes
- Token expiry (30 days)
- CORS enabled for cross-origin requests

## Development

### Adding Menu Items
Run the seeder script:
```bash
node backend/src/seed.js
```

Or add via API:
```bash
POST /api/menu
Content-Type: application/json

{
  "name": "New Item",
  "price": 50,
  "description": "Description",
  "category": "Snacks",
  "available": true
}
```

### Creating Admin Users
Modify backend/src/seed.js and add more admin accounts.

## Production Deployment

### Backend
1. Set NODE_ENV=production
2. Use secure JWT_SECRET
3. Use MongoDB Atlas or cloud database
4. Enable HTTPS
5. Set up proper CORS origins
6. Add rate limiting
7. Implement proper logging

### Frontend
1. Build production bundle:
```bash
npm run build
```
2. Serve from CDN or static hosting
3. Configure API base URL
4. Enable service worker for offline support

## Future Enhancements

- Real payment gateway integration (Razorpay, Stripe)
- SMS/Email notifications for order status
- Order history for users
- Menu item images upload
- QR code generation for table/counter
- Analytics and reporting
- Multi-language support
- Dark mode
- Mobile app (React Native)
- Order customization (add-ons, special instructions)
- Rating and feedback system
- Loyalty points and discounts

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify .env file exists with correct values
- Check if port 5000 is available

### Frontend won't start
- Delete node_modules and reinstall
- Clear npm cache: npm cache clean --force
- Check if port 3000 is available

### Orders not showing in admin dashboard
- Check if admin is logged in
- Verify token is stored in localStorage
- Check browser console for errors
- Verify backend is running

### Pickup verification failing
- Ensure order status is READY
- Check if pickup code is correct (case-sensitive)
- Verify code hasn't been used already

## License

MIT

## Support

For issues and questions, create an issue in the repository.

---

Built with modern web technologies for seamless cafeteria operations.
