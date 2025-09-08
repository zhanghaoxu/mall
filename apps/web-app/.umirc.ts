import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '商城系统',
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '商品',
      path: '/products',
      routes: [
        {
          path: '/products',
          component: './Products',
        },
        {
          path: '/products/:id',
          component: './ProductDetail',
        },
      ],
    },
    {
      name: '购物车',
      path: '/cart',
      component: './Cart',
    },
    {
      name: '订单',
      path: '/orders',
      component: './Orders',
    },
    {
      name: '用户中心',
      path: '/user',
      routes: [
        {
          path: '/user',
          redirect: '/user/profile',
        },
        {
          path: '/user/profile',
          component: './User/Profile',
        },
        {
          path: '/user/orders',
          component: './User/Orders',
        },
      ],
    },
    {
      name: '登录',
      path: '/login',
      component: './Login',
      layout: false,
    },
    {
      name: '注册',
      path: '/register',
      component: './Register',
      layout: false,
    },
  ],
  npmClient: 'pnpm',
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true,
    },
  },
  define: {
    API_BASE_URL: 'http://localhost:8000',
  },
});