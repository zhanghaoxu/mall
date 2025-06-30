import { UserAuthResponse, UserCreateInput, UserLoginInput } from '@mall/shared';
import apiClient from './client';

export const register = async (userData: UserCreateInput): Promise<UserAuthResponse> => {
  const response = await apiClient.post('/auth/register', userData);
  return response.data;
};

export const login = async (credentials: UserLoginInput): Promise<UserAuthResponse> => {
  const response = await apiClient.post('/auth/login', credentials);
  return response.data;
};

export const getCurrentUser = async (): Promise<{ user: UserAuthResponse['user'] }> => {
  const response = await apiClient.get('/auth/me');
  return response.data;
};