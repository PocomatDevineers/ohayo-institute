import { serviceRepository } from './service.repository.js';
import { ServiceDocument, ServiceResponse } from './service.types.js';

class ServiceService {
  async getAllServices(): Promise<ServiceResponse> {
    const services = await serviceRepository.findAll();
    return { success: true, count: services.length, data: services };
  }

  async getServiceBySlug(slug: string): Promise<ServiceResponse> {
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