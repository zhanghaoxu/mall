import { MidwayConfig } from '@midwayjs/core';

export default {
  koa: {
    port: 7001,
    globalPrefix: '/api/user',
    cors: {
      origin: '*',
      allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization', 'Accept'],
      credentials: true,
    },
  },
  orm: {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_DATABASE || 'mall_user',
    synchronize: true,
    logging: false,
    entities: ['**/entity/*{.ts,.js}'],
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
    secret: process.env.JWT_SECRET || 'mall-user-secret-key',
    expiresIn: '7d',
  },
} as MidwayConfig;