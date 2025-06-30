import { Request, Response, NextFunction } from 'express';
import { Product } from '../models';
import { AppError } from '../middleware/error.middleware';

// Get all products
export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, search } = req.query;
    
    let query: any = {};
    
    // Filter by category if provided
    if (category) {
      query.category = category;
    }
    
    // Search by name or description if provided
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    
    const products = await Product.find(query);
    
    res.status(200).json({ products });
  } catch (error) {
    next(error);
  }
};

// Get product by ID
export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    res.status(200).json({ product });
  } catch (error) {
    next(error);
  }
};

// Create a new product
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, price, imageUrl, category, stock } = req.body;
    
    const product = await Product.create({
      name,
      description,
      price,
      imageUrl,
      category,
      stock,
    });
    
    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
};

// Update a product
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, description, price, imageUrl, category, stock } = req.body;
    
    const product = await Product.findByIdAndUpdate(
      id,
      { name, description, price, imageUrl, category, stock },
      { new: true, runValidators: true }
    );
    
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    res.status(200).json({ product });
  } catch (error) {
    next(error);
  }
};

// Delete a product
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findByIdAndDelete(id);
    
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};