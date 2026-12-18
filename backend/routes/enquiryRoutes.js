import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

// @desc    Submit a new quotation / contact enquiry (Public)
// @route   POST /api/enquiries
// @access  Public
router.post('/', async (req, res) => {
  try {
    const {
      referenceId,
      fullName,
      mobile,
      email,
      companyName,
      productService,
      description,
      sourcePage
    } = req.body || {};

    if (!fullName || !mobile) {
      return res.status(400).json({
        success: false,
        message: 'Full name and mobile number are required.'
      });
    }

    const created = await Enquiry.create({
      referenceId: referenceId || `GMS-${Date.now().toString().slice(-6)}`,
      fullName: String(fullName).trim(),
      mobile: String(mobile).trim(),
      email: email ? String(email).trim() : '',
      companyName: companyName ? String(companyName).trim() : '',
      productService: productService ? String(productService).trim() : 'General Advertising Enquiry',
      description: description ? String(description).trim() : '',
      sourcePage: sourcePage ? String(sourcePage).trim() : '/'
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry recorded successfully.',
      data: created
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get all enquiries (Admin Only)
// @route   GET /api/enquiries
// @access  Private (Admin)
router.get('/', requireAdminAuth, async (req, res) => {
  try {
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
    const newCount = enquiries.filter((e) => e.status === 'new').length;
    res.json({
      success: true,
      count: enquiries.length,
      newCount,
      data: enquiries
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Update enquiry status (Admin Only)
// @route   PUT /api/enquiries/:id
// @access  Private (Admin)
router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const { status } = req.body || {};
    const allowed = ['new', 'contacted', 'quoted', 'closed'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid enquiry status.' });
    }

    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    res.json({ success: true, message: 'Enquiry status updated.', data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Delete an enquiry (Admin Only)
// @route   DELETE /api/enquiries/:id
// @access  Private (Admin)
router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    res.json({ success: true, message: 'Enquiry deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
