import { create } from 'zustand';
import { Cart, CartAddItemInput, CartUpdateItemInput } from '@mall/shared';
import * as cartApi from '../api/cart.api';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;
  getCart: () => Promise<void>;
  addItem: (item: CartAddItemInput) => Promise<void>;
  updateItem: (item: CartUpdateItemInput) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  error: null,
  
  getCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const { cart } = await cartApi.getCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to fetch cart',
        isLoading: false,
      });
    }
  },
  
  addItem: async (item) => {
    set({ isLoading: true, error: null });
    try {
      const { cart } = await cartApi.addItemToCart(item);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to add item to cart',
        isLoading: false,
      });
    }
  },
  
  updateItem: async (item) => {
    set({ isLoading: true, error: null });
    try {
      const { cart } = await cartApi.updateCartItem(item);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to update cart item',
        isLoading: false,
      });
    }
  },
  
  removeItem: async (productId) => {
    set({ isLoading: true, error: null });
    try {
      const { cart } = await cartApi.removeCartItem(productId);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to remove cart item',
        isLoading: false,
      });
    }
  },
  
  clearCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const { cart } = await cartApi.clearCart();
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to clear cart',
        isLoading: false,
      });
    }
  },
}));