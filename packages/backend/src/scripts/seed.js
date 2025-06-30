#!/usr/bin/env node

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User } = require('../models/user.model');
const { Product } = require('../models/product.model');
const { Category } = require('../models/category.model');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });

// Sample data
const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Electronic devices and gadgets' },
  { name: 'Clothing', slug: 'clothing', description: 'Apparel and fashion items' },
  { name: 'Books', slug: 'books', description: 'Books and publications' },
  { name: 'Home & Kitchen', slug: 'home-kitchen', description: 'Home and kitchen products' },
];

const products = [
  {
    name: 'Smartphone X',
    slug: 'smartphone-x',
    description: 'Latest smartphone with advanced features',
    price: 999.99,
    stock: 50,
    images: ['https://via.placeholder.com/500x500?text=Smartphone'],
    categorySlug: 'electronics',
  },
  {
    name: 'Laptop Pro',
    slug: 'laptop-pro',
    description: 'High-performance laptop for professionals',
    price: 1499.99,
    stock: 30,
    images: ['https://via.placeholder.com/500x500?text=Laptop'],
    categorySlug: 'electronics',
  },
  {
    name: 'T-shirt Basic',
    slug: 't-shirt-basic',
    description: 'Comfortable cotton t-shirt',
    price: 19.99,
    stock: 100,
    images: ['https://via.placeholder.com/500x500?text=T-shirt'],
    categorySlug: 'clothing',
  },
  {
    name: 'Jeans Classic',
    slug: 'jeans-classic',
    description: 'Classic blue jeans',
    price: 49.99,
    stock: 80,
    images: ['https://via.placeholder.com/500x500?text=Jeans'],
    categorySlug: 'clothing',
  },
  {
    name: 'Programming Guide',
    slug: 'programming-guide',
    description: 'Comprehensive programming guide for beginners',
    price: 29.99,
    stock: 60,
    images: ['https://via.placeholder.com/500x500?text=Book'],
    categorySlug: 'books',
  },
  {
    name: 'Coffee Maker',
    slug: 'coffee-maker',
    description: 'Automatic coffee maker for home use',
    price: 89.99,
    stock: 40,
    images: ['https://via.placeholder.com/500x500?text=Coffee+Maker'],
    categorySlug: 'home-kitchen',
  },
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Regular User',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
  },
];

// Seed function
async function seedDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Seed categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Seeded ${createdCategories.length} categories`);
    
    // Seed products
    const productsWithCategories = await Promise.all(
      products.map(async (product) => {
        const category = await Category.findOne({ slug: product.categorySlug });
        return {
          ...product,
          category: category._id,
        };
      })
    );
    
    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`Seeded ${createdProducts.length} products`);
    
    // Seed users
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return {
          ...user,
          password: hashedPassword,
        };
      })
    );
    
    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`Seeded ${createdUsers.length} users`);
    
    console.log('Database seeding completed successfully');
    
    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding database:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();