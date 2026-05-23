const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

// @desc  Get logged-in user profile
// @route GET /api/users/profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
});

// @desc  Update logged-in user profile
// @route PUT /api/users/profile
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  const { name, username, college, bio, location } = req.body;

  user.name = name || user.name;
  user.college = college ?? user.college;
  user.bio = bio ?? user.bio;
  user.location = location ?? user.location;

  if (username && username !== user.username) {
    const exists = await User.findOne({ username });
    if (exists) {
      res.status(400);
      throw new Error('Username already taken');
    }
    user.username = username;
  }

  if (req.file) {
    user.profilePhoto = req.file.path;
  }

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updated = await user.save();

  res.json({
    _id: updated._id,
    name: updated.name,
    email: updated.email,
    username: updated.username,
    profilePhoto: updated.profilePhoto,
    college: updated.college,
    bio: updated.bio,
    location: updated.location,
    isAdmin: updated.isAdmin,
  });
});

// @desc  Get public seller profile with their listings
// @route GET /api/users/:id
const getSellerProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password -email');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const listings = await Product.find({ seller: req.params.id, status: 'active' }).sort({ createdAt: -1 });

  res.json({ user, listings });
});

module.exports = { getProfile, updateProfile, getSellerProfile };
