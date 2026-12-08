import Gallery from './gallery.model.js';
import { GalleryDocument, GalleryQueryParams, PaginationMeta } from './gallery.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';
import { FilterQuery, SortOrder } from 'mongoose';

class GalleryRepository extends BaseRepository<GalleryDocument> {
  constructor() {
    super(Gallery);
  }

  async findAllGalleries(params: GalleryQueryParams = {}): Promise<{ galleries: GalleryDocument[]; pagination: PaginationMeta }> {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      featured,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    // Build filter
    const filter: FilterQuery<any> = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (featured !== undefined) {
      filter.featured = featured;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { caption: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort
    const sort: Record<string, SortOrder> = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination using aggregate for efficient counting
    const [galleries, totalItems] = await Promise.all([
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

    return { galleries: galleries as unknown as GalleryDocument[], pagination };
  }

  async findByCategory(category: string): Promise<GalleryDocument[]> {
    return this.findAll({ category }, { order: 1, createdAt: -1 }) as Promise<GalleryDocument[]>;
  }

  async findFeatured(): Promise<GalleryDocument[]> {
    return this.findAll({ featured: true }, { order: 1, createdAt: -1 }) as Promise<GalleryDocument[]>;
  }

  async getCategories(): Promise<string[]> {
    return this.model.distinct('category').exec() as Promise<string[]>;
  }
}

export const galleryRepository = new GalleryRepository();