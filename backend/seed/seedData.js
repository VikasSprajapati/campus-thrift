const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Favorite = require('../models/Favorite');

dotenv.config({ path: require('path').join(__dirname, '../.env') });

const PLACEHOLDER_IMG = 'https://placehold.co/600x600/e2e8f0/94a3b8?text=Campus+Thrift';

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');

    await User.deleteMany();
    await Product.deleteMany();
    await Favorite.deleteMany();

    const users = await User.insertMany([
      { name: 'Admin User', email: 'admin@thrift.com', password: await bcrypt.hash('admin123', 10), isAdmin: true, college: 'Campus Thrift HQ', location: 'Mumbai' },
      { name: 'Priya Sharma', email: 'priya@example.com', password: await bcrypt.hash('test1234', 10), college: 'IIT Bombay', bio: 'Fashion lover & thrift enthusiast', location: 'Mumbai' },
      { name: 'Arjun Mehta', email: 'arjun@example.com', password: await bcrypt.hash('test1234', 10), college: 'Delhi University', bio: 'Streetwear collector', location: 'Delhi' },
      { name: 'Sneha Rao', email: 'sneha@example.com', password: await bcrypt.hash('test1234', 10), college: 'Christ University', bio: 'Sustainable fashion advocate', location: 'Bangalore' },
    ]);

    const [, priya, arjun, sneha] = users;

    await Product.insertMany([
      { title: 'Vintage Levi\'s Denim Jacket', description: 'Classic 90s Levi\'s trucker jacket in great condition. Slightly faded for that perfect vintage look.', category: 'outerwear', brand: 'Levi\'s', size: 'M', condition: 'good', color: 'Blue', price: 850, negotiable: true, tags: ['vintage', 'denim', 'streetwear'], gender: 'unisex', images: [PLACEHOLDER_IMG], seller: priya._id },
      { title: 'Oversized White Graphic Tee', description: 'Super comfy oversized tee with minimal chest print. Perfect for casual days.', category: 'tops', brand: 'H&M', size: 'L', condition: 'like-new', color: 'White', price: 299, negotiable: false, tags: ['oversized', 'casual', 'streetwear'], gender: 'unisex', images: [PLACEHOLDER_IMG], seller: priya._id },
      { title: 'Cargo Pants – Olive Green', description: 'Y2K style cargo pants with multiple pockets. Worn twice, in excellent shape.', category: 'bottoms', brand: 'Zara', size: '32', condition: 'like-new', color: 'Olive', price: 650, negotiable: true, tags: ['Y2K', 'cargo', 'streetwear'], gender: 'men', images: [PLACEHOLDER_IMG], seller: arjun._id },
      { title: 'Floral Wrap Dress', description: 'Gorgeous floral wrap dress, perfect for college fests or casual outings.', category: 'dresses', brand: 'FabIndia', size: 'S', condition: 'good', color: 'Multicolor', price: 450, negotiable: false, tags: ['ethnic', 'casual', 'floral'], gender: 'women', images: [PLACEHOLDER_IMG], seller: sneha._id },
      { title: 'Nike Air Force 1 – White', description: 'Classic AF1s in white, size 9. Worn a handful of times, clean with no yellowing.', category: 'shoes', brand: 'Nike', size: '9 UK', condition: 'good', color: 'White', price: 2200, negotiable: true, tags: ['sneakers', 'nike', 'streetwear'], gender: 'unisex', images: [PLACEHOLDER_IMG], seller: arjun._id },
      { title: 'Boho Macrame Bag', description: 'Handmade macrame bag in off-white. Great for fests and beach days.', category: 'accessories', brand: 'Handmade', size: 'One Size', condition: 'new', color: 'Off White', price: 380, negotiable: false, tags: ['boho', 'handmade', 'accessories'], gender: 'women', images: [PLACEHOLDER_IMG], seller: sneha._id },
      { title: 'Formal Black Blazer', description: 'Sharp black blazer from Mango, barely worn. Great for interviews or formal events.', category: 'outerwear', brand: 'Mango', size: 'M', condition: 'like-new', color: 'Black', price: 1200, negotiable: false, tags: ['formal', 'blazer', 'office'], gender: 'women', images: [PLACEHOLDER_IMG], seller: priya._id },
      { title: 'Printed Kurta Set', description: 'Beautiful block-print kurta with palazzo pants. Worn once for a function.', category: 'ethnic', brand: 'W', size: 'M', condition: 'like-new', color: 'Pink', price: 700, negotiable: true, tags: ['ethnic', 'kurta', 'festive'], gender: 'women', images: [PLACEHOLDER_IMG], seller: sneha._id },
    ]);

    console.log('Seed data inserted successfully!');
    console.log('\nDemo Credentials:');
    console.log('Admin  → admin@thrift.com / admin123');
    console.log('Buyer/Seller → priya@example.com / test1234');
    console.log('Buyer/Seller → arjun@example.com / test1234');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
