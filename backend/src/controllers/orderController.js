import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import { nanoid } from 'nanoid';

/**
 * Generate unique pickup code (4-6 chars for easy recognition)
 */
const generatePickupCode = () => {
  return nanoid(5).toUpperCase();
};

/**
 * Create a new order
 * @route POST /api/orders
 * @access Public
 */
export const createOrder = async (req, res) => {
  try {
    const { items, customerName } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }

    // Validate requested items
    const itemIds = items.map((item) => item.menuItemId).filter(Boolean);
    if (itemIds.length !== items.length) {
      return res.status(400).json({ message: 'Each item must include menuItemId' });
    }

    const menuDocs = await MenuItem.find({ _id: { $in: itemIds }, available: true });
    if (menuDocs.length !== items.length) {
      return res.status(400).json({ message: 'Some items are unavailable or invalid' });
    }

    // Build order items from authoritative menu data to prevent tampering
    const orderItems = [];
    for (const item of items) {
      const menuDoc = menuDocs.find((doc) => doc._id.toString() === item.menuItemId);
      const quantity = Number(item.quantity) || 0;

      if (!menuDoc || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid item or quantity' });
      }

      orderItems.push({
        menuItemId: menuDoc._id,
        name: menuDoc.name,
        price: menuDoc.price,
        quantity,
      });
    }

    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (totalAmount <= 0) {
      return res.status(400).json({ message: 'Invalid total calculated' });
    }

    // Generate unique pickup code
    let pickupCode = generatePickupCode();
    let existingOrder = await Order.findOne({ pickupCode });
    while (existingOrder) {
      pickupCode = generatePickupCode();
      existingOrder = await Order.findOne({ pickupCode });
    }

    const order = await Order.create({
      items: orderItems,
      totalAmount,
      pickupCode,
      customerName: customerName?.trim() || 'Guest',
      paymentStatus: 'SUCCESS',
      status: 'PENDING',
    });

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
};

/**
 * Get order by ID
 * @route GET /api/orders/:id
 * @access Public
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Failed to fetch order', error: error.message });
  }
};

/**
 * Get order by pickup code
 * @route GET /api/orders/code/:pickupCode
 * @access Public
 */
export const getOrderByPickupCode = async (req, res) => {
  try {
    const order = await Order.findOne({ pickupCode: req.params.pickupCode.toUpperCase() });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ message: 'Failed to fetch order', error: error.message });
  }
};
