const express = require('express');
const { 
  getProducts, 
  getProductBySlug, 
  createProduct,
  getCategories,
  createCategory
} = require('../controllers/productController');
const router = express.Router();

// Categories
router.get('/categories', getCategories);
router.post('/categories', createCategory);

// Products
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post('/', createProduct);

module.exports = router;
