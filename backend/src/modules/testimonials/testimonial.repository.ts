import Testimonial from './testimonial.model.js';
import { TestimonialDocument } from './testimonial.types.js';
import { isDbConnected } from '../../config/database.js';

class TestimonialRepository {
  async findAll(): Promise<TestimonialDocument[]> {
    if (isDbConnected()) {
      return Testimonial.find().sort({ order: 1 }).lean<TestimonialDocument[]>();
    }
    throw new Error('Database not connected');
  }
}

export const testimonialRepository = new TestimonialRepository();