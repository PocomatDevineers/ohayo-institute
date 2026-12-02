import express from 'express'
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/')
  .get(getTestimonials)
  .post(protect, adminOnly, createTestimonial)

router.route('/:id')
  .get(getTestimonialById)
  .put(protect, adminOnly, updateTestimonial)
  .delete(protect, adminOnly, deleteTestimonial)

export default router
