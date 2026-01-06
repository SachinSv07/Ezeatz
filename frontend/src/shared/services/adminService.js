import api from './api';

/**
 * Admin service for API calls
 */
const adminService = {
  /**
   * Admin login
   */
  login: async (credentials) => {
    const response = await api.post('/admin/login', credentials);
    if (response.data.token) {
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminData', JSON.stringify(response.data));
    }
    return response.data;
  },

  /**
   * Admin logout
   */
  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
  },

  /**
   * Get current admin data from localStorage
   */
  getCurrentAdmin: () => {
    const data = localStorage.getItem('adminData');
    return data ? JSON.parse(data) : null;
  },

  /**
   * Check if admin is logged in
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('adminToken');
  },

  /**
   * Get all orders
   */
  getAllOrders: async (status = 'ALL') => {
    const response = await api.get('/admin/orders', { params: { status } });
    return response.data;
  },

  /**
   * Get order queue
   */
  getOrderQueue: async () => {
    const response = await api.get('/admin/orders/queue');
    return response.data;
  },

  /**
   * Update order status
   */
  updateOrderStatus: async (orderId, status) => {
    const response = await api.patch(`/admin/orders/${orderId}/status`, { status });
    return response.data;
  },

  /**
   * Verify pickup code
   */
  verifyPickupCode: async (pickupCode) => {
    const response = await api.post('/admin/verify-pickup', { pickupCode });
    return response.data;
  },

  /**
   * Get ready orders for display screen (no auth required)
   */
  getReadyOrders: async (limit = 5) => {
    const response = await api.get('/admin/orders/ready-display', { params: { limit } });
    return response.data;
  },

  /**
   * Get dashboard statistics
   */
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },
};

export default adminService;
