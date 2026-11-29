import { testimonialRepository } from './testimonial.repository.js';
import { testimonialsData } from '../../seed/seedData.js';
class TestimonialService {
    async getAllTestimonials() {
        try {
            const testimonials = await testimonialRepository.findAll();
            if (testimonials.length > 0) {
                return { success: true, count: testimonials.length, data: testimonials };
            }
        }
        catch {
            // Fall back to seed data
        }
        return { success: true, count: testimonialsData.length, data: testimonialsData };
    }
}
export const testimonialService = new TestimonialService();
//# sourceMappingURL=testimonial.service.js.map