import express from 'express';
import {
  createOrder,
  getOrderById,
  getOrderByPickupCode,
} from '../controllers/orderController.js';

const router = express.Router();

/**
 * Order routes
 */
router.post('/', createOrder);
router.get('/code/:pickupCode', getOrderByPickupCode);
router.get('/:id', getOrderById);

export default router;
