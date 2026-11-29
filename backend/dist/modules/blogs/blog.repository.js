import Blog from './blog.model.js';
import { isDbConnected } from '../../config/database.js';
class BlogRepository {
    async findAll(filter = {}) {
        if (isDbConnected()) {
            return Blog.find(filter).sort({ order: 1 }).lean();
        }
        throw new Error('Database not connected');
    }
    async findById(id) {
        if (isDbConnected()) {
            return Blog.findById(id).lean();
        }
        return null;
    }
    async create(data) {
        if (isDbConnected()) {
            const blog = new Blog(data);
            return blog.save();
        }
        throw new Error('Database not connected');
    }
    async updateById(id, data) {
        if (isDbConnected()) {
            return Blog.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
        }
        throw new Error('Database not connected');
    }
    async deleteById(id) {
        if (isDbConnected()) {
            return Blog.findByIdAndDelete(id).lean();
        }
        throw new Error('Database not connected');
    }
}
export const blogRepository = new BlogRepository();
//# sourceMappingURL=blog.repository.js.map