import express from 'express';
import PortfolioItem from '../models/PortfolioItem.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

// @desc    Get all dynamic portfolio / Our Work items
// @route   GET /api/portfolio
// @access  Public
router.get('/', async (req, res) => {
  try {
    const items = await PortfolioItem.find({}).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Create a new Our Work / Portfolio item
// @route   POST /api/portfolio
// @access  Private (Admin)
router.post('/', requireAdminAuth, async (req, res) => {
  try {
    const {
      title,
      category,
      categoryLabel,
      format,
      location,
      image,
      productSlug,
      description
    } = req.body || {};

    if (!title || !category || !categoryLabel || !image || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, image, and description are required.'
      });
    }

    const created = await PortfolioItem.create({
      title: title.trim(),
      category: category.trim(),
      categoryLabel: categoryLabel.trim(),
      format: (format && format.trim()) || categoryLabel.trim(),
      location: (location && location.trim()) || 'Hyderabad, Telangana',
      image: image.trim(),
      productSlug: (productSlug && productSlug.trim()) || '',
      description: description.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Portfolio work item added successfully.',
      data: created
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Update a portfolio item
// @route   PUT /api/portfolio/:id
// @access  Private (Admin)
router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const updated = await PortfolioItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Portfolio item not found.' });
    }

    res.json({ success: true, message: 'Portfolio item updated successfully.', data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Delete a portfolio item
// @route   DELETE /api/portfolio/:id
// @access  Private (Admin)
router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const deleted = await PortfolioItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Portfolio item not found.' });
    }
    res.json({ success: true, message: 'Portfolio item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
