import express from 'express';
import {
  loginAdmin,
  getAllOrders,
  getOrderQueue,
  getReadyOrders,
  updateOrderStatus,
  verifyPickupCode,
  getAdminStats,
} from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * Admin routes
 */
router.post('/login', loginAdmin);
router.get('/orders', protect, getAllOrders);
router.get('/orders/queue', protect, getOrderQueue);
router.get('/orders/ready-display', getReadyOrders); // Public for display screen
router.patch('/orders/:id/status', protect, updateOrderStatus);
router.post('/verify-pickup', protect, verifyPickupCode);
router.get('/stats', protect, getAdminStats);

export default router;
