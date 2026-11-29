import { Request, Response, NextFunction } from 'express';
import { testimonialService } from './testimonial.service.js';
import { TestimonialResponse } from './testimonial.types.js';

export const getTestimonials = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.getAllTestimonials();
    res.json(result);
  } catch (error) {
    next(error);
  }
};