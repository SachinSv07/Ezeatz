import MenuItem from '../models/MenuItem.js';

/**
 * Get all available menu items
 * @route GET /api/menu
 * @access Public
 */
export const getMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find({ available: true }).sort({ category: 1, name: 1 });
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ message: 'Failed to fetch menu items', error: error.message });
  }
};

/**
 * Get single menu item by ID
 * @route GET /api/menu/:id
 * @access Public
 */
export const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    
    res.json(menuItem);
  } catch (error) {
    console.error('Error fetching menu item:', error);
    res.status(500).json({ message: 'Failed to fetch menu item', error: error.message });
  }
};

/**
 * Create a new menu item (Admin only - for seeding)
 * @route POST /api/menu
 * @access Private/Admin
 */
export const createMenuItem = async (req, res) => {
  try {
    const { name, price, description, category, available, imageUrl } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    if (Number(price) < 0) {
      return res.status(400).json({ message: 'Price must be positive' });
    }

    const menuItem = await MenuItem.create({
      name,
      price,
      description,
      category,
      available,
      imageUrl,
    });

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ message: 'Failed to create menu item', error: error.message });
  }
};

/**
 * Update menu item availability
 * @route PATCH /api/menu/:id
 * @access Private/Admin
 */
export const updateMenuItemAvailability = async (req, res) => {
  try {
    const { available } = req.body;

    if (typeof available !== 'boolean') {
      return res.status(400).json({ message: 'Available flag must be boolean' });
    }
    
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { available },
      { new: true }
    );

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ message: 'Failed to update menu item', error: error.message });
  }
};
