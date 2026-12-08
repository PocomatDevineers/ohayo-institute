import Admin from './admin.model.js';
import { AdminDocument } from './admin.types.js';
import { BaseRepository } from '../../shared/BaseRepository.js';
import { FilterQuery } from 'mongoose';

class AdminRepository extends BaseRepository<AdminDocument> {
  constructor() {
    super(Admin);
  }

  async findByEmail(email: string): Promise<AdminDocument | null> {
    return this.model.findOne({ email: email.toLowerCase() }).select('+password').exec();
  }

  async findByIdWithPassword(id: string): Promise<AdminDocument | null> {
    return this.model.findById(id).select('+password').lean().exec() as Promise<AdminDocument | null>;
  }

  async findAllAdmins(): Promise<AdminDocument[]> {
    return this.findAll({ isActive: true }, { createdAt: -1 }) as Promise<AdminDocument[]>;
  }

  async updateLastLogin(id: string): Promise<AdminDocument | null> {
    return this.updateById(id, { lastLogin: new Date() } as any) as Promise<AdminDocument | null>;
  }

  async existsByEmail(email: string, excludeId?: string): Promise<boolean> {
    const query: FilterQuery<AdminDocument> = { email: email.toLowerCase() };
    if (excludeId) {
      query._id = { $ne: excludeId } as any;
    }
    const admin = await this.model.findOne(query).lean().exec();
    return !!admin;
  }
}

export const adminRepository = new AdminRepository();