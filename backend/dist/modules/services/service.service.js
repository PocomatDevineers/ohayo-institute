import { serviceRepository } from './service.repository.js';
class ServiceService {
    async getAllServices() {
        const services = await serviceRepository.findAll();
        return { success: true, count: services.length, data: services };
    }
    async getServiceBySlug(slug) {
        const service = await serviceRepository.findBySlug(slug);
        if (!service) {
            return {
                success: false,
                message: `Service with slug '${slug}' not found`,
                data: [],
            };
        }
        return { success: true, data: service };
    }
}
export const serviceService = new ServiceService();
//# sourceMappingURL=service.service.js.map