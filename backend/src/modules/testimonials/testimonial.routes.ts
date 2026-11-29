import { Router } from 'express';
import { getTestimonials } from './testimonial.controller.js';

const router = Router();

router.route('/')
  .get(getTestimonials);

export default router;