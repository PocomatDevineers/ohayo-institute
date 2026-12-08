import Contact from './contact.model.js';
import { ContactDocument, ContactQueryParams, PaginationMeta } from './contact.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';
import { FilterQuery, SortOrder } from 'mongoose';

class ContactRepository extends BaseRepository<ContactDocument> {
  constructor() {
    super(Contact);
  }

  async findAllContacts(): Promise<ContactDocument[]> {
    return this.findAll({}, { createdAt: -1 }) as Promise<ContactDocument[]>;
  }

  async findAllContactsPaginated(params: ContactQueryParams = {}): Promise<{ contacts: ContactDocument[]; pagination: PaginationMeta }> {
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
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort
    const sort: Record<string, SortOrder> = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query with pagination
    const [contacts, totalItems] = await Promise.all([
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

    return { contacts: contacts as unknown as ContactDocument[], pagination };
  }

  async findByEmail(email: string): Promise<ContactDocument | null> {
    return this.model.findOne({ email: email.toLowerCase() }).sort({ createdAt: -1 }).lean().exec() as unknown as Promise<ContactDocument | null>;
  }

  async findRecentByEmail(email: string, minutes: number = 5): Promise<ContactDocument | null> {
    const cutoff = new Date(Date.now() - minutes * 60 * 1000);
    return this.model.findOne({
      email: email.toLowerCase(),
      createdAt: { $gte: cutoff } as any,
    }).sort({ createdAt: -1 }).lean().exec() as unknown as Promise<ContactDocument | null>;
  }
}

export const contactRepository = new ContactRepository();