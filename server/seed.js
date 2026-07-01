import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Soft cotton tee with a relaxed fit. Perfect for everyday wear.',
    price: 24.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    stock: 50,
  },
  {
    name: 'Slim Fit Jeans',
    description: 'Durable denim jeans with a modern slim silhouette.',
    price: 59.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    stock: 30,
  },
  {
    name: 'Leather Wallet',
    description: 'Minimalist leather wallet with card slots and bill compartment.',
    price: 34.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    stock: 40,
  },
  {
    name: 'Canvas Sneakers',
    description: 'Lightweight canvas sneakers for casual comfort.',
    price: 49.99,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
    stock: 25,
  },
  {
    name: 'Wool Beanie',
    description: 'Warm wool beanie for cold weather. One size fits all.',
    price: 19.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&h=400&fit=crop',
    stock: 60,
  },
  {
    name: 'Hooded Sweatshirt',
    description: 'Cozy fleece-lined hoodie with front pocket.',
    price: 44.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    stock: 35,
  },
  {
    name: 'Running Shoes',
    description: 'Breathable mesh running shoes with cushioned sole.',
    price: 79.99,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1606107557195-0f29cb4f3c52?w=400&h=400&fit=crop',
    stock: 20,
  },
  {
    name: 'Leather Belt',
    description: 'Genuine leather belt with brushed metal buckle.',
    price: 29.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=400&h=400&fit=crop',
    stock: 45,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database seeded with sample products');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
