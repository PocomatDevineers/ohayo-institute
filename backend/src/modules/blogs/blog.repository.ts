import Blog from './blog.model.js';
import { BlogDocument, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
import { isDbConnected } from '../../config/database.js';

class BlogRepository {
  async findAll(filter: Record<string, unknown> = {}): Promise<BlogDocument[]> {
    if (isDbConnected()) {
      return Blog.find(filter).sort({ order: 1 }).lean<BlogDocument[]>();
    }
    throw new Error('Database not connected');
  }

  async findById(id: string): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      return Blog.findById(id).lean<BlogDocument>();
    }
    return null;
  }

  async create(data: CreateBlogInput): Promise<BlogDocument> {
    if (isDbConnected()) {
      const blog = new Blog(data);
      return blog.save();
    }
    throw new Error('Database not connected');
  }

  async updateById(id: string, data: UpdateBlogInput): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      return Blog.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean<BlogDocument>();
    }
    throw new Error('Database not connected');
  }

  async deleteById(id: string): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      return Blog.findByIdAndDelete(id).lean<BlogDocument>();
    }
    throw new Error('Database not connected');
  }
}

export const blogRepository = new BlogRepository();