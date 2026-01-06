import mongoose from 'mongoose';

/**
 * User Schema
 * Represents a student/user who places orders
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Guest User',
    },
    deviceId: {
      type: String,
      sparse: true,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

export default User;
