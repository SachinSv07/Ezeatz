import api from './api';

/**
 * Menu service for API calls
 */
const menuService = {
  /**
   * Get all menu items
   */
  getMenuItems: async () => {
    const response = await api.get('/menu');
    return response.data;
  },

  /**
   * Get single menu item
   */
  getMenuItemById: async (id) => {
    const response = await api.get(`/menu/${id}`);
    return response.data;
  },
};

export default menuService;
