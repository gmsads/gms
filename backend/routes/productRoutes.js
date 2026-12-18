import express from 'express';
import Product from '../models/Product.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

const makeSlug = (val) =>
  String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

// @desc    Get all dynamic products
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { categorySlug: String(category).toLowerCase() } : {};
    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get single dynamic product by slug
// @route   GET /api/products/:slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: String(req.params.slug).toLowerCase() });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Create a new product under a service
// @route   POST /api/products
// @access  Private (Admin)
router.post('/', requireAdminAuth, async (req, res) => {
  try {
    const {
      name,
      slug,
      categorySlug,
      categoryName,
      superCategory,
      price,
      description,
      features,
      specs,
      primaryImage,
      images
    } = req.body || {};

    if (!name || !categorySlug || !categoryName || !description || !primaryImage) {
      return res.status(400).json({
        success: false,
        message: 'Name, parent service, description, and primary image are required.'
      });
    }

    const cleanSlug = makeSlug(slug || name);
    const exists = await Product.findOne({ slug: cleanSlug });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `A product with slug '${cleanSlug}' already exists.`
      });
    }

    const parsedFeatures = Array.isArray(features)
      ? features.map((f) => String(f).trim()).filter(Boolean)
      : String(features || '')
          .split('\n')
          .map((f) => f.trim())
          .filter(Boolean);

    const parsedSpecs = specs && typeof specs === 'object' ? specs : {};
    const galleryImages = Array.isArray(images) && images.length > 0
      ? Array.from(new Set([primaryImage.trim(), ...images.map((i) => String(i).trim()).filter(Boolean)]))
      : [primaryImage.trim()];

    const priceText = (price && String(price).trim()) || 'Custom Quotation';

    const created = await Product.create({
      name: name.trim(),
      slug: cleanSlug,
      categorySlug: makeSlug(categorySlug),
      categoryName: categoryName.trim(),
      superCategory: (superCategory && superCategory.trim()) || 'outdoor-hoardings',
      price: priceText,
      hasVerifiedPrice: priceText !== 'Custom Quotation',
      description: description.trim(),
      features: parsedFeatures,
      specs: parsedSpecs,
      hasVerifiedSpecs: Object.keys(parsedSpecs).length > 0,
      primaryImage: primaryImage.trim(),
      images: galleryImages,
      altText: `${name.trim()} by Global Marketing Solutions (GMS) in Hyderabad`
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: created
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private (Admin)
router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.slug) updates.slug = makeSlug(updates.slug);
    if (updates.categorySlug) updates.categorySlug = makeSlug(updates.categorySlug);

    if (updates.features && !Array.isArray(updates.features)) {
      updates.features = String(updates.features)
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);
    }

    if (updates.price !== undefined) {
      const priceText = String(updates.price).trim() || 'Custom Quotation';
      updates.price = priceText;
      updates.hasVerifiedPrice = priceText !== 'Custom Quotation';
    }

    if (updates.specs && typeof updates.specs === 'object') {
      updates.hasVerifiedSpecs = Object.keys(updates.specs).length > 0;
    }

    if (updates.primaryImage) {
      const extra = Array.isArray(updates.images) ? updates.images : [];
      updates.images = Array.from(
        new Set([updates.primaryImage.trim(), ...extra.map((i) => String(i).trim()).filter(Boolean)])
      );
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    res.json({ success: true, message: 'Product updated successfully.', data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
