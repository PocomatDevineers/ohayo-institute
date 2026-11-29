import Service from './service.model.js';
import { ServiceDocument } from './service.types.js';
import { isDbConnected } from '../../config/database.js';

class ServiceRepository {
  async findAll(): Promise<ServiceDocument[]> {
    if (isDbConnected()) {
      return Service.find().sort({ order: 1 }).lean<ServiceDocument[]>();
    }
    throw new Error('Database not connected');
  }

  async findBySlug(slug: string): Promise<ServiceDocument | null> {
    if (isDbConnected()) {
      return Service.findOne({ slug: slug.toLowerCase() }).lean<ServiceDocument>();
    }
    return null;
  }
}

export const serviceRepository = new ServiceRepository();