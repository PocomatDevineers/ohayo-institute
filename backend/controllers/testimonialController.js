import Testimonial from '../models/Testimonial.js'
import { isDbConnected } from '../config/db.js'
import { testimonialsData } from '../seed/seedData.js'

// @desc    Get all testimonials
// @route   GET /api/testimonials
// @access  Public
export const getTestimonials = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const testimonials = await Testimonial.find().sort({ order: 1 })
      if (testimonials && testimonials.length > 0) {
        return res.json({ success: true, count: testimonials.length, data: testimonials })
      }
    }

    return res.json({ success: true, count: testimonialsData.length, data: testimonialsData })
  } catch (error) {
    next(error)
  }
}
