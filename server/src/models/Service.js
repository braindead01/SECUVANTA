import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, maxlength: 500 },
    features: [{ type: String, trim: true }],
    icon: { type: String, default: 'Code2' },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
