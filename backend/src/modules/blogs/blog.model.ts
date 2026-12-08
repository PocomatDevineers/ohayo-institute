import mongoose, { Schema, Document } from 'mongoose';
import { BlogDocument } from './blog.types.js';

const blogSchema = new Schema<BlogDocument>(
  {
    type: {
      type: String,
      enum: ['featured', 'side', 'card'],
      default: 'card',
    },
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true,
    },
    body: {
      type: String,
      default: '',
    },
    date: {
      type: String,
      default: 'August 28, 2026',
    },
    image: {
      type: String,
      default: '',
    },
    publicId: {
      type: String,
      trim: true,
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

blogSchema.index({ type: 1 });
blogSchema.index({ order: 1 });
blogSchema.index({ createdAt: -1 });

const Blog = mongoose.models.Blog || mongoose.model<BlogDocument>('Blog', blogSchema);

export default Blog;