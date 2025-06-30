import { Cart, CartAddItemInput, CartUpdateItemInput } from '@mall/shared';
import apiClient from './client';

export const getCart = async (): Promise<{ cart: Cart }> => {
  const response = await apiClient.get('/cart');
  return response.data;
};

export const addItemToCart = async (item: CartAddItemInput): Promise<{ cart: Cart }> => {
  const response = await apiClient.post('/cart/items', item);
  return response.data;
};

export const updateCartItem = async (item: CartUpdateItemInput): Promise<{ cart: Cart }> => {
  const response = await apiClient.put('/cart/items', item);
  return response.data;
};

export const removeCartItem = async (productId: string): Promise<{ cart: Cart }> => {
  const response = await apiClient.delete(`/cart/items/${productId}`);
  return response.data;
};

export const clearCart = async (): Promise<{ cart: Cart }> => {
  const response = await apiClient.delete('/cart');
  return response.data;
};