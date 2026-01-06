import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import MenuItem from './models/MenuItem.js';

dotenv.config();

/**
 * Seed database with initial data
 */
const seedDatabase = async () => {
  let mongoServer;
  try {
    // Start in-memory MongoDB
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    
    await mongoose.connect(mongoUri);
    console.log('MongoDB In-Memory Connected');

    // Clear existing data
    await Admin.deleteMany();
    await MenuItem.deleteMany();

    // Create admin user
    const admin = await Admin.create({
      username: 'admin',
      password: 'admin123',
      name: 'Cafeteria Manager',
      role: 'admin',
    });
    console.log('Admin created:', admin.username);

    // Create menu items
    const menuItems = [
      // Breakfast
      {
        name: 'Masala Dosa',
        price: 60,
        description: 'Crispy South Indian crepe with spiced potato filling',
        category: 'Breakfast',
        available: true,
      },
      {
        name: 'Idli Sambar',
        price: 40,
        description: 'Steamed rice cakes served with lentil curry',
        category: 'Breakfast',
        available: true,
      },
      {
        name: 'Poha',
        price: 30,
        description: 'Flattened rice cooked with spices and vegetables',
        category: 'Breakfast',
        available: true,
      },
      
      // Lunch
      {
        name: 'Veg Biryani',
        price: 80,
        description: 'Fragrant basmati rice with mixed vegetables',
        category: 'Lunch',
        available: true,
      },
      {
        name: 'Dal Rice',
        price: 50,
        description: 'Steamed rice with lentil curry',
        category: 'Lunch',
        available: true,
      },
      {
        name: 'Chole Bhature',
        price: 70,
        description: 'Spiced chickpeas with fried bread',
        category: 'Lunch',
        available: true,
      },
      {
        name: 'Paneer Paratha',
        price: 60,
        description: 'Flatbread stuffed with cottage cheese',
        category: 'Lunch',
        available: true,
      },
      
      // Snacks
      {
        name: 'Egg Puff',
        price: 25,
        description: 'Flaky pastry filled with spiced egg',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Chicken Puff',
        price: 30,
        description: 'Puff pastry with savory chicken filling',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Samosa',
        price: 20,
        description: 'Fried pastry with savory potato filling',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Vada Pav',
        price: 25,
        description: 'Potato fritter sandwich',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Pav Bhaji',
        price: 60,
        description: 'Mixed vegetable curry with bread',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Cheese Sandwich',
        price: 40,
        description: 'Grilled sandwich with cheese',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Maggi',
        price: 30,
        description: 'Instant noodles',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Lays Chips',
        price: 20,
        description: 'Classic salted potato chips',
        category: 'Snacks',
        available: true,
      },
      {
        name: 'Biscuits Pack',
        price: 15,
        description: 'Assorted cream biscuits',
        category: 'Snacks',
        available: true,
      },
      
      // Beverages
      {
        name: 'Masala Chai',
        price: 15,
        description: 'Spiced Indian tea',
        category: 'Beverages',
        available: true,
      },
      {
        name: 'Coffee',
        price: 20,
        description: 'Hot filter coffee',
        category: 'Beverages',
        available: true,
      },
      {
        name: 'Cold Coffee',
        price: 40,
        description: 'Chilled coffee with ice cream',
        category: 'Beverages',
        available: true,
      },
      {
        name: 'Fresh Lime Soda',
        price: 25,
        description: 'Refreshing lime drink',
        category: 'Beverages',
        available: true,
      },
      {
        name: 'Mango Lassi',
        price: 35,
        description: 'Yogurt-based mango drink',
        category: 'Beverages',
        available: true,
      },
      
      // Dinner
      {
        name: 'Roti Sabzi',
        price: 60,
        description: 'Indian flatbread with vegetable curry',
        category: 'Dinner',
        available: true,
      },
      {
        name: 'Fried Rice',
        price: 70,
        description: 'Stir-fried rice with vegetables',
        category: 'Dinner',
        available: true,
      },
      {
        name: 'Rajma Rice',
        price: 65,
        description: 'Kidney bean curry with rice',
        category: 'Dinner',
        available: true,
      },
    ];

    await MenuItem.insertMany(menuItems);
    console.log(`${menuItems.length} menu items created`);

    console.log('\nSeeding completed successfully!');
    console.log('\nAdmin credentials:');
    console.log('Username: admin');
    console.log('Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

