import Blog from './blog.model.js';
import { BlogDocument } from './blog.types.js';
import { isDbConnected } from '../../config/database.js';

class BlogRepository {
  async findAll(filter: Record<string, unknown> = {}): Promise<BlogDocument[]> {
    if (isDbConnected()) {
      return Blog.find(filter).sort({ order: 1 }).lean();
    }
    throw new Error('Database not connected');
  }

  async findById(id: string): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      return Blog.findById(id).lean();
    }
    return null;
  }
}

export const blogRepository = new BlogRepository();