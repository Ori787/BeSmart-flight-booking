import mongoose from 'mongoose';
import { databaseConfig } from '../config';
import { logger, logDatabase } from '../utils/logger';

let isConnected = false;

export const connectDatabase = async (): Promise<void> => {
  if (isConnected) {
    logger.info('Database already connected');
    return;
  }

  try {
    const startTime = Date.now();
    
    await mongoose.connect(databaseConfig.url, databaseConfig.options);
    
    const duration = Date.now() - startTime;
    isConnected = true;
    
    logDatabase('connect', 'database', duration, true);
    logger.info(`✅ MongoDB connected successfully in ${duration}ms`);
    
    // Handle connection events
    mongoose.connection.on('error', (error) => {
      logger.error('❌ MongoDB connection error:', error);
      isConnected = false;
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️ MongoDB disconnected');
      isConnected = false;
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('🔄 MongoDB reconnected');
      isConnected = true;
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await closeDatabase();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      await closeDatabase();
      process.exit(0);
    });

  } catch (error) {
    const duration = Date.now() - Date.now();
    logDatabase('connect', 'database', duration, false);
    logger.error('❌ Failed to connect to MongoDB:', error);
    throw error;
  }
};

export const closeDatabase = async (): Promise<void> => {
  if (!isConnected) {
    return;
  }

  try {
    const startTime = Date.now();
    await mongoose.connection.close();
    const duration = Date.now() - startTime;
    
    isConnected = false;
    logDatabase('disconnect', 'database', duration, true);
    logger.info(`✅ MongoDB disconnected successfully in ${duration}ms`);
  } catch (error) {
    logger.error('❌ Error closing MongoDB connection:', error);
    throw error;
  }
};

export const getConnectionStatus = (): boolean => {
  return isConnected && mongoose.connection.readyState === 1;
};

export const getConnectionInfo = () => {
  return {
    isConnected: getConnectionStatus(),
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name,
  };
}; 