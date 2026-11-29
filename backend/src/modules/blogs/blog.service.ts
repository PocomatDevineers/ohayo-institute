import { blogRepository } from './blog.repository.js';
import { BlogDocument, BlogResponse } from './blog.types.js';
import { blogsData } from '../../seed/seedData.js';

class BlogService {
  async getAllBlogs(type?: string): Promise<BlogResponse> {
    try {
      const filter = type ? { type } : {};
      const blogs = await blogRepository.findAll(filter);
      if (blogs.length > 0) {
        return { success: true, count: blogs.length, data: blogs };
      }
    } catch {
      // Fall back to seed data
    }

    const filtered = type
      ? blogsData.filter((b) => b.type === type)
      : blogsData;

    return { success: true, count: filtered.length, data: filtered as BlogDocument[] };
  }

  async getBlogById(id: string): Promise<BlogResponse> {
    try {
      const blog = await blogRepository.findById(id);
      if (blog) {
        return { success: true, data: blog };
      }
    } catch {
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

    return { success: true, data: fallback as BlogDocument };
  }
}

export const blogService = new BlogService();