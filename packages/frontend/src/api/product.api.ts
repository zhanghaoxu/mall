import { Product, ProductCreateInput, ProductUpdateInput } from '@mall/shared';
import apiClient from './client';

export const getProducts = async (params?: { category?: string; search?: string }): Promise<{ products: Product[] }> => {
  const response = await apiClient.get('/products', { params });
  return response.data;
};

export const getProductById = async (id: string): Promise<{ product: Product }> => {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (productData: ProductCreateInput): Promise<{ product: Product }> => {
  const response = await apiClient.post('/products', productData);
  return response.data;
};

export const updateProduct = async (id: string, productData: ProductUpdateInput): Promise<{ product: Product }> => {
  const response = await apiClient.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id: string): Promise<{ message: string }> => {
  const response = await apiClient.delete(`/products/${id}`);
  return response.data;
};