import Service from './service.model.js';
import { ServiceDocument } from './service.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';

class ServiceRepository extends BaseRepository<any> {
  constructor() {
    super(Service as any);
  }

  async findAllServices(): Promise<ServiceDocument[]> {
    return this.findAll({}, { order: 1 }) as Promise<ServiceDocument[]>;
  }

  async findBySlug(slug: string): Promise<ServiceDocument | null> {
    return this.model.findOne({ slug: slug.toLowerCase() }).lean().exec() as Promise<ServiceDocument | null>;
  }
}

export const serviceRepository = new ServiceRepository();
