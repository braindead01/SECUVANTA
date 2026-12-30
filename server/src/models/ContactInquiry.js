import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '', maxlength: 30 },
    company: { type: String, trim: true, default: '', maxlength: 120 },
    service: { type: String, required: true, trim: true },
    budget: { type: String, required: true, trim: true },
    description: { type: String, required: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Contacted', 'Closed'],
      default: 'New',
      index: true,
    },
  },
  { timestamps: true }
);

export const ContactInquiry = mongoose.model('ContactInquiry', inquirySchema);
