import express from 'express';
import Admin, { hashPassword } from '../models/Admin.js';
import { generateAdminToken, requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

// Simple in-memory rate limiter for login attempts (max 10 failed attempts per 15 min per IP)
const loginAttempts = new Map();
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

function checkLoginRateLimit(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) return { blocked: false };
  if (now > entry.resetAt) {
    loginAttempts.delete(ip);
    return { blocked: false };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    const minsLeft = Math.ceil((entry.resetAt - now) / 60000);
    return { blocked: true, minsLeft };
  }
  return { blocked: false };
}

function recordFailedLogin(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginAttempts(ip) {
  loginAttempts.delete(ip);
}

// @desc    Admin login (MongoDB-backed with scrypt hashing + rate limit)
// @route   POST /api/admin/login
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const rate = checkLoginRateLimit(ip);
    if (rate.blocked) {
      return res.status(429).json({
        success: false,
        message: `Too many failed login attempts. Please try again in ${rate.minsLeft} minute(s).`
      });
    }

    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required.'
      });
    }

    const admin = await Admin.findOne({ username: username.trim().toLowerCase() }).select(
      '+passwordHash'
    );

    if (!admin || !admin.comparePassword(password)) {
      recordFailedLogin(ip);
      return res.status(401).json({
        success: false,
        message: 'Invalid admin username or password.'
      });
    }

    clearLoginAttempts(ip);
    const token = generateAdminToken(admin);

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: {
        id: admin._id.toString(),
        username: admin.username,
        name: admin.name,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('[Admin Login Error]', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error during login.'
    });
  }
});

// @desc    Verify current admin session
// @route   GET /api/admin/verify
// @access  Private (Admin)
router.get('/verify', requireAdminAuth, (req, res) => {
  res.json({
    success: true,
    admin: req.admin
  });
});

// @desc    Change / Update logged-in admin password
// @route   PUT /api/admin/change-password
// @access  Private (Admin)
router.put('/change-password', requireAdminAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body || {};

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.'
      });
    }

    if (confirmPassword !== undefined && newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match.'
      });
    }

    if (String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.'
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must be different from your current password.'
      });
    }

    const admin = await Admin.findById(req.admin.id).select('+passwordHash');
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found.'
      });
    }

    if (!admin.comparePassword(currentPassword)) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.'
      });
    }

    admin.passwordHash = hashPassword(newPassword);
    admin.tokenVersion = (admin.tokenVersion || 0) + 1;
    await admin.save();

    // Issue fresh token for current session while invalidating all previous sessions
    const freshToken = generateAdminToken(admin);

    return res.json({
      success: true,
      message: 'Password updated successfully.',
      token: freshToken
    });
  } catch (error) {
    console.error('[Change Password Error]', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating password.'
    });
  }
});

// @desc    List all admin accounts
// @route   GET /api/admin/users
// @access  Private (Admin)
router.get('/users', requireAdminAuth, async (req, res) => {
  try {
    const admins = await Admin.find({}).sort({ createdAt: 1 });
    return res.json({
      success: true,
      count: admins.length,
      data: admins.map((a) => ({
        id: a._id.toString(),
        username: a.username,
        name: a.name,
        role: a.role,
        createdBy: a.createdBy,
        createdAt: a.createdAt
      }))
    });
  } catch (error) {
    console.error('[List Admins Error]', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while loading admin accounts.'
    });
  }
});

// @desc    Create a new admin account
// @route   POST /api/admin/users
// @access  Private (Admin)
router.post('/users', requireAdminAuth, async (req, res) => {
  try {
    const { username, name, password, role } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required.'
      });
    }

    const cleanUsername = String(username).trim().toLowerCase();
    if (!/^[a-z0-9._-]{3,32}$/.test(cleanUsername)) {
      return res.status(400).json({
        success: false,
        message:
          'Username must be 3–32 characters and contain only letters, numbers, dots, hyphens, or underscores.'
      });
    }

    if (String(password).length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long.'
      });
    }

    const existing = await Admin.findOne({ username: cleanUsername });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Admin username '${cleanUsername}' already exists.`
      });
    }

    const newAdmin = await Admin.create({
      username: cleanUsername,
      name: (name && String(name).trim()) || cleanUsername,
      passwordHash: hashPassword(password),
      role: role === 'superadmin' ? 'superadmin' : 'admin',
      createdBy: req.admin.username
    });

    return res.status(201).json({
      success: true,
      message: `Admin account '${newAdmin.username}' created successfully.`,
      data: {
        id: newAdmin._id.toString(),
        username: newAdmin.username,
        name: newAdmin.name,
        role: newAdmin.role,
        createdBy: newAdmin.createdBy,
        createdAt: newAdmin.createdAt
      }
    });
  } catch (error) {
    console.error('[Create Admin Error]', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while creating admin account.'
    });
  }
});

// @desc    Delete an admin account
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
router.delete('/users/:id', requireAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (id === req.admin.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own currently logged-in admin account.'
      });
    }

    const totalAdmins = await Admin.countDocuments();
    if (totalAdmins <= 1) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete the last remaining admin account.'
      });
    }

    const deleted = await Admin.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found.'
      });
    }

    return res.json({
      success: true,
      message: `Admin account '${deleted.username}' removed successfully.`
    });
  } catch (error) {
    console.error('[Delete Admin Error]', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting admin account.'
    });
  }
});

export default router;
