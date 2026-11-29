import { testimonialService } from './testimonial.service.js';
export const getTestimonials = async (_req, res, next) => {
    try {
        const result = await testimonialService.getAllTestimonials();
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=testimonial.controller.js.map