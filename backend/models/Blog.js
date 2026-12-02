import mongoose from 'mongoose'

const blogSchema = new mongoose.Schema(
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
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

const Blog = mongoose.models.Blog || mongoose.model('Blog', blogSchema)
export default Blog
