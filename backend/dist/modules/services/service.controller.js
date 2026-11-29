import { serviceService } from './service.service.js';
export const getServices = async (_req, res, next) => {
    try {
        const result = await serviceService.getAllServices();
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
export const getServiceBySlug = async (req, res, next) => {
    try {
        const { slug } = req.params;
        const result = await serviceService.getServiceBySlug(slug);
        if (!result.success) {
            res.status(404).json(result);
            return;
        }
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=service.controller.js.map