import mongoose from 'mongoose';

/**
 * Order Schema
 * Represents a customer order with pickup code
 */
const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        menuItemId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'MenuItem',
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
    pickupCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    isPickupCodeUsed: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    paymentStatus: {
      type: String,
      enum: ['PENDING', 'SUCCESS', 'FAILED'],
      default: 'SUCCESS',
    },
    customerName: {
      type: String,
      default: 'Guest',
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ pickupCode: 1, isPickupCodeUsed: 1 });

const Order = mongoose.model('Order', orderSchema);

export default Order;
