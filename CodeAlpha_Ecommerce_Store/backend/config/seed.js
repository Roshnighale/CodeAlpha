// Run with: npm run seed
// Wipes existing products/users and inserts sample data, including an admin login.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const User = require('../models/User');
const Product = require('../models/Product');

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Over-ear wireless headphones with noise cancellation and 30-hour battery life.',
    price: 79.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/400x400?text=Headphones',
    countInStock: 25,
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches, ideal for typing and gaming.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/400x400?text=Keyboard',
    countInStock: 40,
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Soft, breathable 100% cotton t-shirt, available in multiple colors.',
    price: 14.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/400x400?text=T-Shirt',
    countInStock: 100,
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned soles for everyday training.',
    price: 59.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/400x400?text=Shoes',
    countInStock: 60,
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated water bottle that keeps drinks cold for 24 hours or hot for 12.',
    price: 19.99,
    category: 'Home & Kitchen',
    image: 'https://via.placeholder.com/400x400?text=Water+Bottle',
    countInStock: 80,
  },
  {
    name: 'Non-Stick Frying Pan',
    description: '10-inch non-stick frying pan, oven safe up to 450°F.',
    price: 24.99,
    category: 'Home & Kitchen',
    image: 'https://via.placeholder.com/400x400?text=Frying+Pan',
    countInStock: 35,
  },
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'Comprehensive guide to modern JavaScript programming.',
    price: 34.99,
    category: 'Books',
    image: 'https://via.placeholder.com/400x400?text=JS+Book',
    countInStock: 15,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip 6mm thick yoga mat with carrying strap.',
    price: 22.99,
    category: 'Sports & Fitness',
    image: 'https://via.placeholder.com/400x400?text=Yoga+Mat',
    countInStock: 50,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await User.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@codealpha.test',
      password: 'admin123',
      role: 'admin',
    });

    const demoUser = await User.create({
      name: 'Demo User',
      email: 'user@codealpha.test',
      password: 'user1234',
      role: 'user',
    });

    const productsWithCreator = products.map((p) => ({ ...p, createdBy: admin._id }));
    await Product.insertMany(productsWithCreator);

    console.log('Data seeded successfully!');
    console.log('-----------------------------------');
    console.log('Admin login: admin@codealpha.test / admin123');
    console.log('User login:  user@codealpha.test / user1234');
    console.log('-----------------------------------');

    process.exit();
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
