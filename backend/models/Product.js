import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required'],
      unique: true,
      trim: true,
      lowercase: true
    },
    categorySlug: {
      type: String,
      required: [true, 'Parent service slug is required'],
      trim: true,
      lowercase: true
    },
    categoryName: {
      type: String,
      required: [true, 'Parent service name is required'],
      trim: true
    },
    superCategory: {
      type: String,
      default: 'outdoor-hoardings',
      trim: true
    },
    price: {
      type: String,
      default: 'Custom Quotation',
      trim: true
    },
    hasVerifiedPrice: {
      type: Boolean,
      default: false
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true
    },
    features: {
      type: [String],
      default: []
    },
    specs: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    hasVerifiedSpecs: {
      type: Boolean,
      default: false
    },
    primaryImage: {
      type: String,
      required: [true, 'Primary image is required'],
      trim: true
    },
    images: {
      type: [String],
      default: []
    },
    altText: {
      type: String,
      default: '',
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;
