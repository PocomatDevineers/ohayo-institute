import Service from './service.model.js';
import { ServiceDocument } from './service.types.js';
import { isDbConnected } from '../../config/database.js';

class ServiceRepository {
  async findAll(): Promise<ServiceDocument[]> {
    if (isDbConnected()) {
      const services = await (Service as any).find().sort({ order: 1 }).lean().exec();
      return services as ServiceDocument[];
    }
    throw new Error('Database not connected');
  }

  async findBySlug(slug: string): Promise<ServiceDocument | null> {
    if (isDbConnected()) {
      const service = await (Service as any).findOne({ slug: slug.toLowerCase() }).lean().exec();
      return service as ServiceDocument | null;
    }
    return null;
  }
}

export const serviceRepository = new ServiceRepository();