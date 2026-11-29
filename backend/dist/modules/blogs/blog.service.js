import { blogRepository } from './blog.repository.js';
import { blogsData } from '../../seed/seedData.js';
import { ApiError } from '../../middleware/error.middleware.js';
class BlogService {
    async getAllBlogs(type) {
        try {
            const filter = type ? { type } : {};
            const blogs = await blogRepository.findAll(filter);
            if (blogs.length > 0) {
                return { success: true, count: blogs.length, data: blogs };
            }
        }
        catch {
            // Fall back to seed data
        }
        const filtered = type
            ? blogsData.filter((b) => b.type === type)
            : blogsData;
        return { success: true, count: filtered.length, data: filtered };
    }
    async getBlogById(id) {
        try {
            const blog = await blogRepository.findById(id);
            if (blog) {
                return { success: true, data: blog };
            }
        }
        catch {
            // Fall back to seed data
        }
        const fallback = blogsData.find((b, i) => b._id === id || String(i + 1) === id);
        if (!fallback) {
            return {
                success: false,
                message: 'Blog post not found',
                data: [],
            };
        }
        return { success: true, data: fallback };
    }
    async createBlog(data) {
        const blog = await blogRepository.create(data);
        return { success: true, message: 'Blog created successfully', data: blog };
    }
    async updateBlog(id, data) {
        const blog = await blogRepository.updateById(id, data);
        if (!blog) {
            throw ApiError.notFound('Blog post not found');
        }
        return { success: true, message: 'Blog updated successfully', data: blog };
    }
    async deleteBlog(id) {
        const blog = await blogRepository.deleteById(id);
        if (!blog) {
            throw ApiError.notFound('Blog post not found');
        }
        return { success: true, message: 'Blog deleted successfully', data: [] };
    }
}
export const blogService = new BlogService();
//# sourceMappingURL=blog.service.js.map