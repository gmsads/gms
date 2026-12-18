import mongoose from 'mongoose';

const portfolioItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Portfolio category is required'],
      trim: true
    },
    categoryLabel: {
      type: String,
      required: [true, 'Portfolio category label is required'],
      trim: true
    },
    format: {
      type: String,
      default: '',
      trim: true
    },
    location: {
      type: String,
      default: 'Hyderabad, Telangana',
      trim: true
    },
    image: {
      type: String,
      required: [true, 'Project image is required'],
      trim: true
    },
    productSlug: {
      type: String,
      default: '',
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const PortfolioItem = mongoose.model('PortfolioItem', portfolioItemSchema);

export default PortfolioItem;
