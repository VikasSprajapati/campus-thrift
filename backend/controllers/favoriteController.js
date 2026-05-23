const asyncHandler = require('express-async-handler');
const Favorite = require('../models/Favorite');

// @desc  Get all favorites for logged-in user
// @route GET /api/favorites
const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id })
    .populate({
      path: 'product',
      populate: { path: 'seller', select: 'name profilePhoto' },
    })
    .sort({ createdAt: -1 });

  const activeProducts = favorites.filter((f) => f.product && f.product.status !== 'sold');
  res.json(activeProducts.map((f) => f.product));
});

// @desc  Toggle favorite (add or remove)
// @route POST /api/favorites/:productId
const toggleFavorite = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const existing = await Favorite.findOne({ user: req.user._id, product: productId });

  if (existing) {
    await existing.deleteOne();
    return res.json({ favorited: false, message: 'Removed from favorites' });
  }

  await Favorite.create({ user: req.user._id, product: productId });
  res.status(201).json({ favorited: true, message: 'Added to favorites' });
});

// @desc  Check if a product is favorited
// @route GET /api/favorites/:productId/check
const checkFavorite = asyncHandler(async (req, res) => {
  const exists = await Favorite.findOne({ user: req.user._id, product: req.params.productId });
  res.json({ favorited: !!exists });
});

module.exports = { getFavorites, toggleFavorite, checkFavorite };
