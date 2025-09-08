import { BaseEntity } from './common';
import { Product, ProductSku } from './product';

// 订单状态
export enum OrderStatus {
  PENDING = 'pending',           // 待付款
  PAID = 'paid',                // 已付款
  SHIPPED = 'shipped',          // 已发货
  DELIVERED = 'delivered',      // 已送达
  COMPLETED = 'completed',      // 已完成
  CANCELLED = 'cancelled',      // 已取消
  REFUNDED = 'refunded'         // 已退款
}

// 订单项
export interface OrderItem extends BaseEntity {
  orderId: string;
  productId: string;
  skuId?: string;
  productName: string;
  productImage: string;
  skuSpecs?: string;
  price: number;
  quantity: number;
  totalPrice: number;
  product?: Product;
  sku?: ProductSku;
}

// 收货地址
export interface ShippingAddress {
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  district: string;
  address: string;
  zipCode?: string;
}

// 订单实体
export interface Order extends BaseEntity {
  orderNo: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  payAmount: number;
  discountAmount: number;
  shippingFee: number;
  shippingAddress: ShippingAddress;
  remark?: string;
  paymentMethod?: string;
  paymentTime?: Date;
  shippingTime?: Date;
  deliveryTime?: Date;
  completedTime?: Date;
  cancelledTime?: Date;
  cancelReason?: string;
  items: OrderItem[];
}

// 创建订单请求
export interface CreateOrderRequest {
  items: {
    productId: string;
    skuId?: string;
    quantity: number;
  }[];
  shippingAddress: ShippingAddress;
  remark?: string;
}

// 订单搜索参数
export interface OrderSearchParams {
  userId?: string;
  status?: OrderStatus;
  orderNo?: string;
  startDate?: Date;
  endDate?: Date;
}

// 订单统计
export interface OrderStats {
  totalOrders: number;
  totalAmount: number;
  pendingOrders: number;
  paidOrders: number;
  shippedOrders: number;
  completedOrders: number;
  cancelledOrders: number;
}