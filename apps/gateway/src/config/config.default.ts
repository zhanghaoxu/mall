import { MidwayConfig } from '@midwayjs/core';

export default {
  koa: {
    port: 8000,
    globalPrefix: '/api',
    cors: {
      origin: '*',
      allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization', 'Accept'],
      credentials: true,
    },
  },
  redis: {
    client: {
      port: parseInt(process.env.REDIS_PORT) || 6379,
      host: process.env.REDIS_HOST || 'localhost',
      password: process.env.REDIS_PASSWORD || '',
      db: 0,
    },
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'mall-gateway-secret-key',
    expiresIn: '7d',
  },
  services: {
    user: process.env.USER_SERVICE_URL || 'http://localhost:7001',
    product: process.env.PRODUCT_SERVICE_URL || 'http://localhost:7002',
    order: process.env.ORDER_SERVICE_URL || 'http://localhost:7003',
    payment: process.env.PAYMENT_SERVICE_URL || 'http://localhost:7004',
  },
} as MidwayConfig;