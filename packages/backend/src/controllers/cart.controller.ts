import { Request, Response, NextFunction } from 'express';
import { Cart, Product } from '../models';
import { AppError } from '../middleware/error.middleware';

// Get user's cart
export const getCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      // Create a new cart if it doesn't exist
      cart = await Cart.create({ userId, items: [] });
    }
    
    // Populate product details
    const populatedCart = await Cart.findById(cart._id).populate({
      path: 'items.productId',
      select: 'name price imageUrl stock',
    });
    
    res.status(200).json({ cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Add item to cart
export const addItemToCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    
    // Validate product exists and has enough stock
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    if (product.stock < quantity) {
      throw new AppError('Not enough stock available', 400);
    }
    
    // Find or create cart
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }
    
    // Check if product already in cart
    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );
    
    if (itemIndex > -1) {
      // Update quantity if product already in cart
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      cart.items.push({ productId, quantity });
    }
    
    await cart.save();
    
    // Populate product details
    const populatedCart = await Cart.findById(cart._id).populate({
      path: 'items.productId',
      select: 'name price imageUrl stock',
    });
    
    res.status(200).json({ cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Update cart item quantity
export const updateCartItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    
    // Validate product exists and has enough stock
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    if (product.stock < quantity) {
      throw new AppError('Not enough stock available', 400);
    }
    
    // Find cart
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      throw new AppError('Cart not found', 404);
    }
    
    // Find item in cart
    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );
    
    if (itemIndex === -1) {
      throw new AppError('Item not found in cart', 404);
    }
    
    // Update quantity
    cart.items[itemIndex].quantity = quantity;
    
    await cart.save();
    
    // Populate product details
    const populatedCart = await Cart.findById(cart._id).populate({
      path: 'items.productId',
      select: 'name price imageUrl stock',
    });
    
    res.status(200).json({ cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Remove item from cart
export const removeCartItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;
    
    // Find cart
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      throw new AppError('Cart not found', 404);
    }
    
    // Remove item from cart
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );
    
    await cart.save();
    
    // Populate product details
    const populatedCart = await Cart.findById(cart._id).populate({
      path: 'items.productId',
      select: 'name price imageUrl stock',
    });
    
    res.status(200).json({ cart: populatedCart });
  } catch (error) {
    next(error);
  }
};

// Clear cart
export const clearCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user._id;
    
    // Find cart
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      throw new AppError('Cart not found', 404);
    }
    
    // Clear items
    cart.items = [];
    
    await cart.save();
    
    res.status(200).json({ cart });
  } catch (error) {
    next(error);
  }
};