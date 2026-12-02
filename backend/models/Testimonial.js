import mongoose from 'mongoose'

const testimonialSchema = new mongoose.Schema(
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

const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema)
export default Testimonial
