import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      trim: true,
      default: () => `GMS-${Date.now().toString().slice(-6)}`
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true
    },
    email: {
      type: String,
      default: '',
      trim: true
    },
    companyName: {
      type: String,
      default: '',
      trim: true
    },
    productService: {
      type: String,
      default: 'General Advertising Enquiry',
      trim: true
    },
    description: {
      type: String,
      default: '',
      trim: true
    },
    sourcePage: {
      type: String,
      default: '/',
      trim: true
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoted', 'closed'],
      default: 'new'
    }
  },
  {
    timestamps: true
  }
);

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
