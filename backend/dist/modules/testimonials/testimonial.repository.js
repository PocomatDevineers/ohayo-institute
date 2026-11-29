import Testimonial from './testimonial.model.js';
import { isDbConnected } from '../../config/database.js';
class TestimonialRepository {
    async findAll() {
        if (isDbConnected()) {
            return Testimonial.find().sort({ order: 1 }).lean();
        }
        throw new Error('Database not connected');
    }
}
export const testimonialRepository = new TestimonialRepository();
//# sourceMappingURL=testimonial.repository.js.map