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
      // Production must have MONGO_URI set
      if (isProduction()) {
        console.error('❌ PRODUCTION REQUIRES MONGO_URI');
        console.error('Set MONGO_URI environment variable to your MongoDB Atlas connection string');
        console.error('Example: mongodb+srv://user:password@cluster.mongodb.net/dbname');
        process.exit(1);
      }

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
      // Production cannot fall back to in-memory
      if (isProduction()) {
        console.error('❌ PRODUCTION CONNECTION FAILED - NO FALLBACK AVAILABLE');
        console.error('Check your MONGO_URI environment variable and ensure MongoDB Atlas cluster is accessible');
        process.exit(1);
      }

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
 * Production mode check
 */
const isProduction = () => {
  const env = process.env.NODE_ENV || 'development';
  return env === 'production' || env === 'railway';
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

