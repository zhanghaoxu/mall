import { Order, OrderCreateInput } from '@mall/shared';
import apiClient from './client';

export const getOrders = async (): Promise<{ orders: Order[] }> => {
  const response = await apiClient.get('/orders');
  return response.data;
};

export const getOrderById = async (id: string): Promise<{ order: Order }> => {
  const response = await apiClient.get(`/orders/${id}`);
  return response.data;
};

export const createOrder = async (orderData: OrderCreateInput): Promise<{ order: Order }> => {
  const response = await apiClient.post('/orders', orderData);
  return response.data;
};

export const cancelOrder = async (id: string): Promise<{ order: Order }> => {
  const response = await apiClient.put(`/orders/${id}/cancel`);
  return response.data;
};