import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const config = {
  port: process.env.PORT || 12001,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/mall',
  jwtSecret: process.env.JWT_SECRET || 'default_jwt_secret_key',
  nodeEnv: process.env.NODE_ENV || 'development',
};

export default config;