import express from 'express'
import { getTestimonials } from '../controllers/testimonialController.js'

const router = express.Router()

router.route('/')
  .get(getTestimonials)

export default router
