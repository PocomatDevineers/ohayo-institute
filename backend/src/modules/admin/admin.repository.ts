import Admin from './admin.model.js';
import { AdminDocument } from './admin.types.js';

class AdminRepository {
  async create(data: Partial<AdminDocument>): Promise<AdminDocument> {
    const admin = new Admin(data);
    return admin.save();
  }

  async findByEmail(email: string): Promise<AdminDocument | null> {
    return (Admin as any).findOne({ email: email.toLowerCase() }).select('+password').lean().exec();
  }

  async findById(id: string): Promise<AdminDocument | null> {
    return (Admin as any).findById(id).lean().exec();
  }

  async findByIdWithPassword(id: string): Promise<AdminDocument | null> {
    return (Admin as any).findById(id).select('+password').lean().exec();
  }

  async findAll(): Promise<AdminDocument[]> {
    return (Admin as any).find({ isActive: true }).sort({ createdAt: -1 }).lean().exec();
  }

  async updateById(id: string, data: Partial<AdminDocument>): Promise<AdminDocument | null> {
    return (Admin as any).findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean().exec();
  }

  async updateLastLogin(id: string): Promise<AdminDocument | null> {
    return (Admin as any).findByIdAndUpdate(id, { lastLogin: new Date() }, { new: true }).lean().exec();
  }

  async deleteById(id: string): Promise<AdminDocument | null> {
    return (Admin as any).findByIdAndDelete(id).lean().exec();
  }

  async existsByEmail(email: string, excludeId?: string): Promise<boolean> {
    const query: any = { email: email.toLowerCase() };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const admin = await (Admin as any).findOne(query).lean().exec();
    return !!admin;
  }
}

export const adminRepository = new AdminRepository();