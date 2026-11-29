import Testimonial from './testimonial.model.js';
import { TestimonialDocument } from './testimonial.types.js';
import { isDbConnected } from '../../config/database.js';

class TestimonialRepository {
  async findAll(): Promise<TestimonialDocument[]> {
    if (isDbConnected()) {
      const testimonials = await (Testimonial as any).find().sort({ order: 1 }).lean().exec();
      return testimonials as TestimonialDocument[];
    }
    throw new Error('Database not connected');
  }
}

export const testimonialRepository = new TestimonialRepository();