require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const User = require('./models/User');
const Product = require('./models/Product');

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Product.deleteMany();

  // Create admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@shop.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create regular user
  await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
  });

  // Create products
  const products = [
    { name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones with 30hr battery life.', price: 2999, category: 'Electronics', stock: 50, image: 'https://via.placeholder.com/300x200?text=Headphones' },
    { name: 'Running Shoes', description: 'Lightweight and breathable running shoes for all terrain.', price: 1499, category: 'Sports', stock: 30, image: 'https://via.placeholder.com/300x200?text=Shoes' },
    { name: 'Cotton T-Shirt', description: 'Comfortable 100% cotton unisex t-shirt, available in multiple colors.', price: 399, category: 'Clothing', stock: 100, image: 'https://via.placeholder.com/300x200?text=T-Shirt' },
    { name: 'JavaScript Book', description: 'Complete guide to modern JavaScript programming for beginners.', price: 599, category: 'Books', stock: 25, image: 'https://via.placeholder.com/300x200?text=JS+Book' },
    { name: 'Smart Watch', description: 'Feature-rich smartwatch with health tracking and GPS.', price: 4999, category: 'Electronics', stock: 20, image: 'https://via.placeholder.com/300x200?text=Watch' },
    { name: 'Coffee Maker', description: 'Automatic drip coffee maker, brews 12 cups in 8 minutes.', price: 1899, category: 'Home', stock: 15, image: 'https://via.placeholder.com/300x200?text=Coffee+Maker' },
    { name: 'Yoga Mat', description: 'Non-slip eco-friendly yoga mat, 6mm thick with carry strap.', price: 799, category: 'Sports', stock: 40, image: 'https://via.placeholder.com/300x200?text=Yoga+Mat' },
    { name: 'Face Serum', description: 'Vitamin C brightening face serum for glowing skin.', price: 699, category: 'Beauty', stock: 60, image: 'https://via.placeholder.com/300x200?text=Serum' },
  ];

  await Product.insertMany(products.map(p => ({ ...p, createdBy: admin._id })));

  console.log('✅ Seed complete!');
  console.log('   Admin → admin@shop.com / admin123');
  console.log('   User  → john@example.com / user123');
  process.exit();
};

seed().catch(e => { console.error(e); process.exit(1); });
