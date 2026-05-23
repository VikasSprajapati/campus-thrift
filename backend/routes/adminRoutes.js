const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, getAllProducts, adminDeleteProduct, getStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect, admin);

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/products', getAllProducts);
router.delete('/products/:id', adminDeleteProduct);

module.exports = router;
