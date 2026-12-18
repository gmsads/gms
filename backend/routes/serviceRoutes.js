import express from 'express';
import Service from '../models/Service.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

const makeSlug = (val) =>
  String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

// @desc    Get all dynamic services
// @route   GET /api/services
// @access  Public
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({}).sort({ createdAt: -1 });
    res.json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Create a new service
// @route   POST /api/services
// @access  Private (Admin)
router.post('/', requireAdminAuth, async (req, res) => {
  try {
    const { name, slug, superCategory, intro, image } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Service name is required.' });
    }

    const cleanSlug = makeSlug(slug || name);
    const exists = await Service.findOne({ slug: cleanSlug });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `A service with slug '${cleanSlug}' already exists.`
      });
    }

    const created = await Service.create({
      name: name.trim(),
      slug: cleanSlug,
      superCategory: (superCategory && superCategory.trim()) || 'outdoor-hoardings',
      intro: (intro && intro.trim()) || '',
      image: (image && image.trim()) || ''
    });

    res.status(201).json({
      success: true,
      message: 'Service created successfully.',
      data: created
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private (Admin)
router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.slug) updates.slug = makeSlug(updates.slug);
    if (updates.name) updates.name = String(updates.name).trim();

    const updated = await Service.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    res.json({ success: true, message: 'Service updated successfully.', data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private (Admin)
router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({ success: true, message: 'Service deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
