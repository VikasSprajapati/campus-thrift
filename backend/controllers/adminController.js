const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

// @desc  Get all users
// @route GET /api/admin/users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

// @desc  Delete a user
// @route DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (user.isAdmin) {
    res.status(400);
    throw new Error('Cannot delete admin user');
  }

  await user.deleteOne();
  res.json({ message: 'User removed' });
});

// @desc  Get all products (for moderation)
// @route GET /api/admin/products
const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({})
    .populate('seller', 'name email')
    .sort({ createdAt: -1 });
  res.json(products);
});

// @desc  Admin delete any product
// @route DELETE /api/admin/products/:id
const adminDeleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed by admin' });
});

// @desc  Get platform stats
// @route GET /api/admin/stats
const getStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalProducts, soldProducts, activeProducts] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Product.countDocuments({ status: 'sold' }),
    Product.countDocuments({ status: 'active' }),
  ]);

  res.json({ totalUsers, totalProducts, soldProducts, activeProducts });
});

module.exports = { getAllUsers, deleteUser, getAllProducts, adminDeleteProduct, getStats };
