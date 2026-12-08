import mongoose, { Schema, Document } from 'mongoose';
import { TestimonialDocument } from './testimonial.types.js';

const testimonialSchema = new Schema<TestimonialDocument>(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: [100, 'Name must be at most 100 characters'],
    },
    avatar: {
      type: String,
      default: '',
      trim: true,
    },
    publicId: {
      type: String,
      trim: true,
    },
    quote: {
      type: String,
      required: [true, 'Quote text is required'],
      trim: true,
      maxlength: [1000, 'Quote must be at most 1000 characters'],
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

testimonialSchema.index({ order: 1 });
testimonialSchema.index({ createdAt: -1 });

const Testimonial = mongoose.models.Testimonial || mongoose.model<TestimonialDocument>('Testimonial', testimonialSchema);

export default Testimonial;