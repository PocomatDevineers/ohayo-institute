import Course from './course.model.js';
import { isDbConnected } from '../../config/database.js';
class CourseRepository {
    async findAll() {
        if (isDbConnected()) {
            return Course.find().sort({ order: 1 }).lean();
        }
        throw new Error('Database not connected');
    }
    async findByLevel(level) {
        if (isDbConnected()) {
            return Course.findOne({ level: level.toUpperCase() }).lean();
        }
        return null;
    }
}
export const courseRepository = new CourseRepository();
//# sourceMappingURL=course.repository.js.map