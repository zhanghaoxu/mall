import { BaseEntity } from './common';

// 支付方式
export enum PaymentMethod {
  ALIPAY = 'alipay',
  WECHAT = 'wechat',
  BANK_CARD = 'bank_card',
  BALANCE = 'balance'
}

// 支付状态
export enum PaymentStatus {
  PENDING = 'pending',     // 待支付
  SUCCESS = 'success',     // 支付成功
  FAILED = 'failed',       // 支付失败
  CANCELLED = 'cancelled', // 已取消
  REFUNDED = 'refunded'    // 已退款
}

// 支付记录
export interface Payment extends BaseEntity {
  paymentNo: string;
  orderId: string;
  orderNo: string;
  userId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  thirdPartyTransactionId?: string;
  paidAt?: Date;
  failedReason?: string;
  refundAmount?: number;
  refundedAt?: Date;
  refundReason?: string;
}

// 创建支付请求
export interface CreatePaymentRequest {
  orderId: string;
  method: PaymentMethod;
  returnUrl?: string;
  notifyUrl?: string;
}

// 支付响应
export interface PaymentResponse {
  paymentNo: string;
  paymentUrl?: string;
  qrCode?: string;
  formData?: Record<string, any>;
}

// 支付回调数据
export interface PaymentNotification {
  paymentNo: string;
  thirdPartyTransactionId: string;
  status: PaymentStatus;
  amount: number;
  paidAt: Date;
  signature: string;
}

// 退款请求
export interface RefundRequest {
  paymentNo: string;
  refundAmount: number;
  refundReason: string;
}

// 退款响应
export interface RefundResponse {
  refundNo: string;
  status: 'success' | 'failed' | 'processing';
  refundedAt?: Date;
  failedReason?: string;
}