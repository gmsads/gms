import Blog from '../models/Blog.js';

const blogCategories = [
  'All Posts',
  'Mobile Van & Transit',
  'Signage & LED Boards',
  'Outdoor & Events',
  'Printing & Branding',
  'Marketing Tips'
];

// @desc    Get all blogs (with optional search and category filter)
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};

    if (category && category !== 'All Posts') {
      query.category = category;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }];
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    console.error('Error fetching blogs:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching blogs',
      error: error.message
    });
  }
};

// @desc    Get single blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await Blog.findOne({ slug: slug.toLowerCase() });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: `Blog post with slug '${slug}' not found`
      });
    }

    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error(`Error fetching blog by slug '${req.params.slug}':`, error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching blog post',
      error: error.message
    });
  }
};

// @desc    Create a new blog post
// @route   POST /api/blogs
// @access  Private (Admin)
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      slug,
      category,
      author,
      date,
      readTime,
      image,
      excerpt,
      tags,
      content,
      featured
    } = req.body;

    if (!title || !category || !image || !excerpt || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, category, image, excerpt, and content.'
      });
    }

    const rawSlug = (slug && slug.trim()) || title;
    const generatedSlug = rawSlug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    // Check for duplicate slug
    const existingBlog = await Blog.findOne({ slug: generatedSlug });
    if (existingBlog) {
      return res.status(400).json({
        success: false,
        message: `A blog post with slug '${generatedSlug}' already exists.`
      });
    }

    const paragraphs = Array.isArray(content)
      ? content.map((p) => String(p).trim()).filter(Boolean)
      : String(content)
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

    const parsedTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim()).filter(Boolean)
      : typeof tags === 'string'
      ? tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const blog = await Blog.create({
      title: title.trim(),
      slug: generatedSlug,
      category: category.trim(),
      author: (author && author.trim()) || 'Global Marketing Solutions',
      date:
        (date && date.trim()) ||
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric'
        }),
      readTime: (readTime && readTime.trim()) || '4 min read',
      image: image.trim(),
      excerpt: excerpt.trim(),
      tags: parsedTags,
      content: paragraphs,
      featured: Boolean(featured)
    });

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: blog
    });
  } catch (error) {
    console.error('Error creating blog post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while creating blog post',
      error: error.message
    });
  }
};

// @desc    Update an existing blog post
// @route   PUT /api/blogs/:identifier (slug or _id)
// @access  Private (Admin)
export const updateBlog = async (req, res) => {
  try {
    const { identifier } = req.params;
    const isObjectId = identifier.match(/^[0-9a-fA-F]{24}$/);

    const query = isObjectId ? { _id: identifier } : { slug: identifier.toLowerCase() };
    const updates = { ...req.body };

    if (updates.slug) {
      updates.slug = updates.slug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }

    if (updates.content && !Array.isArray(updates.content)) {
      updates.content = String(updates.content)
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
    }

    if (updates.tags && typeof updates.tags === 'string') {
      updates.tags = updates.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
    }

    const blog = await Blog.findOneAndUpdate(query, updates, {
      new: true,
      runValidators: true
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: `Blog post '${identifier}' not found`
      });
    }

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: blog
    });
  } catch (error) {
    console.error('Error updating blog post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while updating blog post',
      error: error.message
    });
  }
};

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:identifier (slug or _id)
// @access  Private (Admin)
export const deleteBlog = async (req, res) => {
  try {
    const { identifier } = req.params;
    const isObjectId = identifier.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: identifier } : { slug: identifier.toLowerCase() };

    const blog = await Blog.findOneAndDelete(query);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: `Blog post '${identifier}' not found`
      });
    }

    res.json({
      success: true,
      message: 'Blog post deleted successfully',
      data: {}
    });
  } catch (error) {
    console.error('Error deleting blog post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting blog post',
      error: error.message
    });
  }
};

// @desc    Get blog categories
// @route   GET /api/blogs/meta/categories
// @access  Public
export const getBlogCategories = async (req, res) => {
  try {
    const distinctCategories = await Blog.distinct('category');
    const merged = Array.from(new Set([...blogCategories, ...distinctCategories]));
    res.json({
      success: true,
      data: merged
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching categories',
      error: error.message
    });
  }
};
