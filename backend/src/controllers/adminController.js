import Admin from '../models/Admin.js';
import Order from '../models/Order.js';
import { generateToken } from '../middleware/auth.js';

/**
 * Admin login
 * @route POST /api/admin/login
 * @access Public
 */
export const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Please provide username and password' });
    }

    // Find admin
    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await admin.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(admin._id);

    res.json({
      _id: admin._id,
      username: admin.username,
      name: admin.name,
      role: admin.role,
      token,
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

/**
 * Get all orders for admin dashboard
 * @route GET /api/admin/orders
 * @access Private/Admin
 */
export const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status && status !== 'ALL') {
      query.status = status;
    }

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
};

/**
 * Get order queue (PENDING and PREPARING orders)
 * @route GET /api/admin/orders/queue
 * @access Private/Admin
 */
export const getOrderQueue = async (req, res) => {
  try {
    const orders = await Order.find({
      status: { $in: ['PENDING', 'PREPARING', 'READY'] },
    }).sort({ createdAt: 1 }); // FIFO

    res.json(orders);
  } catch (error) {
    console.error('Error fetching order queue:', error);
    res.status(500).json({ message: 'Failed to fetch order queue', error: error.message });
  }
};

/**
 * Get ready orders for display screen
 * @route GET /api/admin/orders/ready-display
 * @access Public (no auth needed for display screen)
 */
export const getReadyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ status: 'READY' })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('pickupCode customerName items createdAt');

    res.json(orders);
  } catch (error) {
    console.error('Error fetching ready orders:', error);
    res.status(500).json({ message: 'Failed to fetch ready orders', error: error.message });
  }
};

/**
 * Update order status
 * @route PATCH /api/admin/orders/:id/status
 * @access Private/Admin
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const allowedTransitions = {
      PENDING: ['PREPARING', 'CANCELLED'],
      PREPARING: ['READY', 'CANCELLED'],
      READY: ['COMPLETED', 'CANCELLED'],
      COMPLETED: [],
      CANCELLED: [],
    };

    const nextStates = allowedTransitions[order.status] || [];
    if (!nextStates.includes(status)) {
      return res.status(400).json({
        message: `Invalid status transition from ${order.status} to ${status}`,
      });
    }

    order.status = status;
    if (status === 'COMPLETED') {
      order.isPickupCodeUsed = true; // one-time use enforcement
    }
    await order.save();

    res.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ message: 'Failed to update order status', error: error.message });
  }
};

/**
 * Verify pickup code and mark order as completed
 * @route POST /api/admin/verify-pickup
 * @access Private/Admin
 */
export const verifyPickupCode = async (req, res) => {
  try {
    const { pickupCode } = req.body;

    if (!pickupCode) {
      return res.status(400).json({ message: 'Pickup code is required' });
    }

    // Find order with pickup code
    const order = await Order.findOne({ pickupCode: pickupCode.toUpperCase() });

    if (!order) {
      return res.status(404).json({ message: 'Invalid pickup code' });
    }

    // Reject if already completed or code used
    if (order.status === 'COMPLETED' || order.isPickupCodeUsed) {
      return res.status(400).json({
        message: 'Pickup code already used or order completed',
        order,
      });
    }

    // Check if order is ready
    if (order.status !== 'READY') {
      return res.status(400).json({
        message: `Order is not ready yet. Current status: ${order.status}`,
        order,
      });
    }

    // Mark as completed and code as used
    order.status = 'COMPLETED';
    order.isPickupCodeUsed = true;
    await order.save();

    res.json({
      message: 'Pickup verified successfully',
      order,
    });
  } catch (error) {
    console.error('Error verifying pickup code:', error);
    res.status(500).json({ message: 'Failed to verify pickup code', error: error.message });
  }
};


/**
 * Get admin dashboard statistics
 * @route GET /api/admin/stats
 * @access Private/Admin
 */
export const getAdminStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const stats = await Order.aggregate([
      {
        $facet: {
          todayOrders: [
            { $match: { createdAt: { $gte: today } } },
            { $count: 'count' },
          ],
          pendingOrders: [
            { $match: { status: 'PENDING' } },
            { $count: 'count' },
          ],
          preparingOrders: [
            { $match: { status: 'PREPARING' } },
            { $count: 'count' },
          ],
          readyOrders: [
            { $match: { status: 'READY' } },
            { $count: 'count' },
          ],
          completedToday: [
            { 
              $match: { 
                status: 'COMPLETED',
                createdAt: { $gte: today }
              } 
            },
            { $count: 'count' },
          ],
          todayRevenue: [
            { 
              $match: { 
                createdAt: { $gte: today },
                paymentStatus: 'SUCCESS'
              } 
            },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } },
          ],
        },
      },
    ]);

    const result = {
      todayOrders: stats[0].todayOrders[0]?.count || 0,
      pendingOrders: stats[0].pendingOrders[0]?.count || 0,
      preparingOrders: stats[0].preparingOrders[0]?.count || 0,
      readyOrders: stats[0].readyOrders[0]?.count || 0,
      completedToday: stats[0].completedToday[0]?.count || 0,
      todayRevenue: stats[0].todayRevenue[0]?.total || 0,
    };

    res.json(result);
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ message: 'Failed to fetch statistics', error: error.message });
  }
};
