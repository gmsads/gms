import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'Blog slug is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Blog category is required'],
      trim: true
    },
    author: {
      type: String,
      default: 'Global Marketing Solutions',
      trim: true
    },
    date: {
      type: String,
      default: () =>
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric'
        })
    },
    readTime: {
      type: String,
      default: '4 min read'
    },
    image: {
      type: String,
      required: [true, 'Blog image URL is required'],
      trim: true
    },
    excerpt: {
      type: String,
      required: [true, 'Blog excerpt is required'],
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    content: {
      type: [String],
      required: [true, 'Blog content paragraphs are required']
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Virtual for client compatibility
blogSchema.virtual('blogId').get(function () {
  return this.id || this._id.toString();
});

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;
