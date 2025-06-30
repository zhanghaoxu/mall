import { Request, Response, NextFunction } from 'express';
import { Order, Product, Cart } from '../models';
import { AppError } from '../middleware/error.middleware';
import { OrderStatus } from '@mall/shared';

// Get all orders for a user
export const getUserOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    
    res.status(200).json({ orders });
  } catch (error) {
    next(error);
  }
};

// Get order by ID
export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    
    const order = await Order.findById(id);
    
    if (!order) {
      throw new AppError('Order not found', 404);
    }
    
    // Check if the order belongs to the user or user is admin
    if (order.userId.toString() !== userId.toString() && req.user.role !== 'ADMIN') {
      throw new AppError('Not authorized to access this order', 403);
    }
    
    res.status(200).json({ order });
  } catch (error) {
    next(error);
  }
};

// Create a new order
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const { items, shippingAddress, paymentMethod } = req.body;
    
    // Validate items
    if (!items || items.length === 0) {
      throw new AppError('Order must contain at least one item', 400);
    }
    
    // Calculate total amount and validate stock
    let totalAmount = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        throw new AppError(`Product with ID ${item.productId} not found`, 404);
      }
      
      if (product.stock < item.quantity) {
        throw new AppError(`Not enough stock for ${product.name}`, 400);
      }
      
      // Update stock
      product.stock -= item.quantity;
      await product.save();
      
      // Add to order items
      orderItems.push({
        productId: product._id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
      });
      
      // Add to total amount
      totalAmount += product.price * item.quantity;
    }
    
    // Create order
    const order = await Order.create({
      userId,
      items: orderItems,
      totalAmount,
      status: OrderStatus.PENDING,
      shippingAddress,
      paymentMethod,
    });
    
    // Clear user's cart
    await Cart.findOneAndUpdate({ userId }, { $set: { items: [] } });
    
    res.status(201).json({ order });
  } catch (error) {
    next(error);
  }
};

// Update order status (admin only)
export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!order) {
      throw new AppError('Order not found', 404);
    }
    
    res.status(200).json({ order });
  } catch (error) {
    next(error);
  }
};

// Cancel order
export const cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    
    const order = await Order.findById(id);
    
    if (!order) {
      throw new AppError('Order not found', 404);
    }
    
    // Check if the order belongs to the user or user is admin
    if (order.userId.toString() !== userId.toString() && req.user.role !== 'ADMIN') {
      throw new AppError('Not authorized to cancel this order', 403);
    }
    
    // Check if order can be cancelled
    if (order.status !== OrderStatus.PENDING) {
      throw new AppError('Only pending orders can be cancelled', 400);
    }
    
    // Update order status
    order.status = OrderStatus.CANCELLED;
    await order.save();
    
    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }
    
    res.status(200).json({ order });
  } catch (error) {
    next(error);
  }
};