export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartAddItemInput {
  productId: string;
  quantity: number;
}

export interface CartUpdateItemInput {
  productId: string;
  quantity: number;
}

export interface CartRemoveItemInput {
  productId: string;
}