const prisma = require('../lib/prisma');

// --- Category Controllers ---
const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, slug } = req.body;
    const category = await prisma.category.create({
      data: { name, slug },
    });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error creating category', error: error.message });
  }
};

// --- Product Controllers ---
const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        images: true,
        variants: true,
      },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: true,
        variants: true,
      },
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, slug, description, basePrice, salePrice, categoryId, images, variants } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        basePrice,
        salePrice,
        categoryId,
        images: {
          create: images.map(url => ({ url }))
        },
        variants: {
          create: variants.map(v => ({
            size: v.size,
            color: v.color,
            stock: v.stock,
            sku: v.sku
          }))
        }
      },
      include: {
        images: true,
        variants: true
      }
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

module.exports = {
  getCategories,
  createCategory,
  getProducts,
  getProductBySlug,
  createProduct
};
