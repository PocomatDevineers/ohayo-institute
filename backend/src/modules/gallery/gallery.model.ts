import mongoose, { Schema, Document } from 'mongoose';
import { GalleryDocument } from './gallery.types.js';

const gallerySchema = new Schema<GalleryDocument>(
  {
    title: {
      type: String,
      required: [true, 'Gallery title is required'],
      trim: true,
      maxlength: [200, 'Title must be at most 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      default: 'General',
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    publicId: {
      type: String,
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: [500, 'Caption must be at most 500 characters'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

gallerySchema.index({ category: 1 });
gallerySchema.index({ featured: 1 });
gallerySchema.index({ order: 1 });
gallerySchema.index({ createdAt: -1 });

const Gallery = mongoose.models.Gallery || mongoose.model<GalleryDocument>('Gallery', gallerySchema);

export default Gallery;