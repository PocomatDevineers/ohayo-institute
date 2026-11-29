import Blog from './blog.model.js';
import { BlogDocument, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
import { isDbConnected } from '../../config/database.js';

class BlogRepository {

  async findAll(filter: Record<string, unknown> = {}): Promise<BlogDocument[]> {
    if (isDbConnected()) {
      const blogs = await (Blog as any).find(filter).sort({ order: 1 }).lean().exec();
      return blogs as BlogDocument[];
    }
    throw new Error('Database not connected');
  }

  async findById(id: string): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      const blog = await (Blog as any).findById(id).lean().exec();
      return blog as BlogDocument | null;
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
      const blog = await (Blog as any).findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean().exec();
      return blog as BlogDocument | null;
    }
    throw new Error('Database not connected');
  }

  async deleteById(id: string): Promise<BlogDocument | null> {
    if (isDbConnected()) {
      const blog = await (Blog as any).findByIdAndDelete(id).lean().exec();
      return blog as BlogDocument | null;
    }
    throw new Error('Database not connected');
  }
}

export const blogRepository = new BlogRepository();