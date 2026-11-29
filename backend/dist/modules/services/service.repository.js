import Service from './service.model.js';
import { isDbConnected } from '../../config/database.js';
class ServiceRepository {
    async findAll() {
        if (isDbConnected()) {
            return Service.find().sort({ order: 1 }).lean();
        }
        throw new Error('Database not connected');
    }
    async findBySlug(slug) {
        if (isDbConnected()) {
            return Service.findOne({ slug: slug.toLowerCase() }).lean();
        }
        return null;
    }
}
export const serviceRepository = new ServiceRepository();
//# sourceMappingURL=service.repository.js.map