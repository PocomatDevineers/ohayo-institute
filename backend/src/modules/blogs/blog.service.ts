import { blogRepository } from './blog.repository.js';
import { BlogDocument, BlogResponse, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
import { blogsData } from '../../seed/seedData.js';
import { ApiError } from '../../middleware/error.middleware.js';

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

    return { success: true, count: filtered.length, data: filtered as unknown as BlogDocument[] };
  }

  async getBlogById(id: string): Promise<BlogResponse> {
    try {
      const blog = await blogRepository.findById(id);
      if (blog) {
        return { success: true, data: blog as BlogDocument };
      }
    } catch {
      // Fall back to seed data
    }

    const fallback = blogsData.find((b, i) => b._id === id || String(i + 1) === id);
    if (!fallback) {
      return {
        success: false,
        message: 'Blog post not found',
        data: [] as BlogDocument[],
      };
    }

    return { success: true, data: fallback as BlogDocument };
  }

  async createBlog(data: CreateBlogInput): Promise<BlogResponse> {
    const blog = await blogRepository.create(data);
    return { success: true, message: 'Blog created successfully', data: blog as BlogDocument };
  }

  async updateBlog(id: string, data: UpdateBlogInput): Promise<BlogResponse> {
    const blog = await blogRepository.updateById(id, data);
    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }
    return { success: true, message: 'Blog updated successfully', data: blog as BlogDocument };
  }

  async deleteBlog(id: string): Promise<BlogResponse> {
    const blog = await blogRepository.deleteById(id);
    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }
    return { success: true, message: 'Blog deleted successfully', data: [] as BlogDocument[] };
  }
}

export const blogService = new BlogService();