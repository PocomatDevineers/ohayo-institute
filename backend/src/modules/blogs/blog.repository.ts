import Blog from './blog.model.js';
import { BlogDocument, BlogQueryParams, PaginationMeta } from './blog.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';
import { FilterQuery, SortOrder } from 'mongoose';

class BlogRepository extends BaseRepository<any> {
  constructor() {
    super(Blog);
  }

  async findAllBlogs(params: BlogQueryParams = {}): Promise<{ blogs: BlogDocument[]; pagination: PaginationMeta }> {
    const {
      page = 1,
      limit = 10,
      type,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    // Build filter
    const filter: FilterQuery<any> = {};

    if (type) {
      filter.type = type;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { body: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort
    const sort: Record<string, SortOrder> = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination
    const [blogs, totalItems] = await Promise.all([
      this.model.find(filter).sort(sort).skip(skip).limit(limit).lean().exec(),
      this.model.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalItems / limit) || 1;

    const pagination: PaginationMeta = {
      currentPage: page,
      totalPages,
      totalItems,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };

    return { blogs: blogs as unknown as BlogDocument[], pagination };
  }
}

export const blogRepository = new BlogRepository();
