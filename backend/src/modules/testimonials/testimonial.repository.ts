import Testimonial from './testimonial.model.js';
import { TestimonialDocument, TestimonialQueryParams, PaginationMeta } from './testimonial.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';
import { FilterQuery, SortOrder } from 'mongoose';

class TestimonialRepository extends BaseRepository<TestimonialDocument> {
  constructor() {
    super(Testimonial);
  }

  async findAllTestimonials(params: TestimonialQueryParams = {}): Promise<{ testimonials: TestimonialDocument[]; pagination: PaginationMeta }> {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    // Build filter
    const filter: FilterQuery<any> = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { quote: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort
    const sort: Record<string, SortOrder> = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination
    const [testimonials, totalItems] = await Promise.all([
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

    return { testimonials: testimonials as unknown as TestimonialDocument[], pagination };
  }

  async getAllUnpaginated(): Promise<TestimonialDocument[]> {
    return super.findAll({}, { order: 1, createdAt: -1 });
  }
}

export const testimonialRepository = new TestimonialRepository();