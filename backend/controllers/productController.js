const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// @desc  Get all products (with search, filter, sort, pagination)
// @route GET /api/products
const getProducts = asyncHandler(async (req, res) => {
  const { keyword, category, size, condition, gender, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;

  const query = { status: 'active' };

  if (keyword) query.$text = { $search: keyword };
  if (category) query.category = category;
  if (size) query.size = size;
  if (condition) query.condition = condition;
  if (gender) query.gender = gender;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
  };
  const sortBy = sortOptions[sort] || sortOptions.newest;

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .populate('seller', 'name profilePhoto college')
    .sort(sortBy)
    .skip(skip)
    .limit(Number(limit));

  res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @desc  Get single product
// @route GET /api/products/:id
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    'seller',
    'name profilePhoto college location bio email createdAt'
  );

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json(product);
});

// @desc  Create product
// @route POST /api/products
const createProduct = asyncHandler(async (req, res) => {
  const { title, description, category, brand, size, condition, color, price, negotiable, tags, gender, status } = req.body;

  const images = req.files?.map((f) => f.path) || [];

  if (images.length === 0) {
    res.status(400);
    throw new Error('At least one image is required');
  }

  const product = await Product.create({
    title,
    description,
    category,
    brand,
    size,
    condition,
    color,
    price: Number(price),
    negotiable: negotiable === 'true',
    tags: tags ? tags.split(',').map((t) => t.trim()) : [],
    gender,
    status: status || 'active',
    images,
    seller: req.user._id,
  });

  res.status(201).json(product);
});

// @desc  Update product
// @route PUT /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  const { title, description, category, brand, size, condition, color, price, negotiable, tags, gender, status } = req.body;

  let images = product.images;
  if (req.files?.length > 0) {
    images = req.files.map((f) => f.path);
  }

  Object.assign(product, {
    title: title || product.title,
    description: description || product.description,
    category: category || product.category,
    brand: brand ?? product.brand,
    size: size || product.size,
    condition: condition || product.condition,
    color: color ?? product.color,
    price: price ? Number(price) : product.price,
    negotiable: negotiable !== undefined ? negotiable === 'true' : product.negotiable,
    tags: tags ? tags.split(',').map((t) => t.trim()) : product.tags,
    gender: gender || product.gender,
    status: status || product.status,
    images,
  });

  const updated = await product.save();
  res.json(updated);
});

// @desc  Delete product
// @route DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.seller.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(403);
    throw new Error('Not authorized');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

// @desc  Mark product as sold
// @route PUT /api/products/:id/sold
const markAsSold = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.seller.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  product.status = 'sold';
  await product.save();
  res.json({ message: 'Marked as sold', product });
});

// @desc  Get seller's own listings
// @route GET /api/products/my-listings
const getMyListings = asyncHandler(async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json(products);
});

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct, markAsSold, getMyListings };
