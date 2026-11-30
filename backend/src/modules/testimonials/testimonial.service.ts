import { testimonialRepository } from './testimonial.repository.js';
import { TestimonialDocument, TestimonialResponse } from './testimonial.types.js';


class TestimonialService {
  async getAllTestimonials(): Promise<TestimonialResponse> {
    try {
      const testimonials = await testimonialRepository.findAll();
      if (testimonials.length > 0) {
        return { success: true, count: testimonials.length, data: testimonials };
      }
    } catch {
      // Fall back to seed data
    }

   
  }
}

export const testimonialService = new TestimonialService();