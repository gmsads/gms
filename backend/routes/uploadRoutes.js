import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const ALLOWED_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif'
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB max
  },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIMES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WEBP, and GIF image files are allowed.'));
    }
  }
});

function uploadBufferToCloudinary(buffer) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'gms-website',
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }]
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

const router = express.Router();

// @desc    Upload image to Cloudinary CDN
// @route   POST /api/upload
// @access  Private (Admin)
router.post('/', requireAdminAuth, (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Image upload failed.'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided.'
      });
    }

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return res.status(500).json({
        success: false,
        message: 'Cloudinary credentials are not configured on the server.'
      });
    }

    try {
      const result = await uploadBufferToCloudinary(req.file.buffer);
      return res.status(201).json({
        success: true,
        message: 'Image uploaded to Cloudinary successfully.',
        url: result.secure_url,
        publicId: result.public_id
      });
    } catch (uploadErr) {
      console.error('[Cloudinary Upload Error]', uploadErr.message);
      return res.status(500).json({
        success: false,
        message: uploadErr.message || 'Cloudinary upload failed.'
      });
    }
  });
});

export default router;
