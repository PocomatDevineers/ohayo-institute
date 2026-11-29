import mongoose, { Schema, Document } from 'mongoose';
import { TestimonialDocument } from './testimonial.types.js';

const testimonialSchema = new Schema<TestimonialDocument>(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    quote: {
      type: String,
      required: [true, 'Quote text is required'],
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

const Testimonial = mongoose.models.Testimonial || mongoose.model<TestimonialDocument>('Testimonial', testimonialSchema);

export default Testimonial;