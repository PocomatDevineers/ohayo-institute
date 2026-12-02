import Testimonial from '../models/Testimonial.js'
import { isDbConnected } from '../config/db.js'

// Official Ohayo Student Testimonials
export const defaultTestimonials = [
  {
    name: 'Ankit Ale',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    quote:
      'The team was friendly, professional and always ready to answer my questions. They guided me through the whole process and made it far less stressful.',
    rating: 5,
    order: 1,
  },
  {
    name: 'Sujata Gurung',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    quote:
      'Classes were practical and the teachers were patient. I cleared N4 on my first attempt and my documents were ready well before the deadline.',
    rating: 5,
    order: 2,
  },
  {
    name: 'Bibek Thapa',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    quote:
      'Counselling was honest about what I could and could not apply for. That saved me a lot of time and money.',
    rating: 5,
    order: 3,
  },
  {
    name: 'Prakriti Sharma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    quote:
      'Excellent consultancy service — professional, responsive and very helpful throughout the visa process. Highly recommended.',
    rating: 5,
    order: 4,
  },
]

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

    return res.json({ success: true, count: defaultTestimonials.length, data: defaultTestimonials })
  } catch (error) {
    next(error)
  }
}
