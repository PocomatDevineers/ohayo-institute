import mongoose from 'mongoose'

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Photo title is required'],
      trim: true,
      default: 'Ohayo Institute Moment',
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL or path is required'],
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      default: 'General',
    },
    caption: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

const Gallery = mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema)
export default Gallery
