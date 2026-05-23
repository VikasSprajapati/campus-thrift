const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getSellerProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('profilePhoto'), updateProfile);
router.get('/:id', getSellerProfile);

module.exports = router;
