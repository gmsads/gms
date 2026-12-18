import express from 'express';
import {
  getBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogCategories
} from '../controllers/blogController.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

// Metadata
router.get('/meta/categories', getBlogCategories);

// Public reads + Admin-protected writes
router.route('/').get(getBlogs).post(requireAdminAuth, createBlog);

router.route('/:slug').get(getBlogBySlug);

router
  .route('/:identifier')
  .put(requireAdminAuth, updateBlog)
  .delete(requireAdminAuth, deleteBlog);

export default router;
