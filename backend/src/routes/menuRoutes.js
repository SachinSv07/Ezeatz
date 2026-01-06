import express from 'express';
import {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItemAvailability,
} from '../controllers/menuController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * Menu routes
 */
router.get('/', getMenuItems);
router.get('/:id', getMenuItemById);
router.post('/', protect, createMenuItem);
router.patch('/:id', protect, updateMenuItemAvailability);

export default router;
