import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

/**
 * Resolve Mongo URI from env
 */
const getMongoUri = () => process.env.MONGO_URI || process.env.MONGODB_URI || '';

/**
 * Connect to MongoDB database, falling back to in-memory when no URI provided.
 */
const connectDB = async () => {
  try {
    const mongoUri = getMongoUri();
    const shouldUseMemory = !mongoUri;
    const connectOptions = { serverSelectionTimeoutMS: 3000 };

    if (shouldUseMemory) {
      mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      const conn = await mongoose.connect(memoryUri, connectOptions);
      console.log(`MongoDB In-Memory Connected: ${conn.connection.host}`);
      return;
    }

    try {
      const conn = await mongoose.connect(mongoUri, connectOptions);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (primaryError) {
      console.warn(`MongoDB primary connection failed (${primaryError.message}). Falling back to in-memory.`);
      mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      const conn = await mongoose.connect(memoryUri, connectOptions);
      console.log(`MongoDB In-Memory Connected: ${conn.connection.host}`);
    }
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 */
export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  } catch (error) {
    console.error('Error disconnecting:', error);
  }
};

export default connectDB;

