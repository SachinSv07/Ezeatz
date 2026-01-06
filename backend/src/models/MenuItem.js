import mongoose from 'mongoose';

/**
 * MenuItem Schema
 * Represents food items available in the cafeteria
 */
const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['Breakfast', 'Lunch', 'Snacks', 'Beverages', 'Dinner'],
      default: 'Snacks',
    },
    available: {
      type: Boolean,
      default: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

export default MenuItem;
