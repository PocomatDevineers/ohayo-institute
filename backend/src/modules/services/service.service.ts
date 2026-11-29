import { serviceRepository } from './service.repository.js';
import { ServiceDocument, ServiceResponse } from './service.types.js';
import { servicesData } from '../../seed/seedData.js';

class ServiceService {
  async getAllServices(): Promise<ServiceResponse> {
    try {
      const services = await serviceRepository.findAll();
      if (services.length > 0) {
        return { success: true, count: services.length, data: services };
      }
    } catch {
      // Fall back to seed data
    }

    // Fallback to seeded data
    return { success: true, count: servicesData.length, data: servicesData as ServiceDocument[] };
  }


  
  async getServiceBySlug(slug: string): Promise<ServiceResponse> {
    try {
      const service = await serviceRepository.findBySlug(slug);
      if (service) {
        return { success: true, data: service };
      }
    } catch {
      // Fall back to seed data
    }

    const fallback = servicesData.find((s) => s.slug === slug.toLowerCase());
    if (!fallback) {
      return {
        success: false,
        message: `Service with slug '${slug}' not found`,
        data: [],
      };
    }

    return { success: true, data: fallback as ServiceDocument };
  }
}

export const serviceService = new ServiceService();