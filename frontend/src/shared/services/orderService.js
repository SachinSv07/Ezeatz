import api from './api';

/**
 * Order service for API calls
 */
const orderService = {
  /**
   * Create a new order
   */
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  /**
   * Get order by ID
   */
  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  /**
   * Get order by pickup code
   */
  getOrderByPickupCode: async (pickupCode) => {
    const response = await api.get(`/orders/code/${pickupCode}`);
    return response.data;
  },
};

export default orderService;
