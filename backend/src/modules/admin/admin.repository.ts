import Admin from './admin.model.js';
import { AdminDocument } from './admin.types.js';

class AdminRepository {
  async create(data: Partial<AdminDocument>): Promise<AdminDocument> {
    const admin = new Admin(data);
    return admin.save();
  }

  async findByEmail(email: string): Promise<AdminDocument | null> {
    return Admin.findOne({ email: email.toLowerCase() }).select('+password');
  }

  async findById(id: string): Promise<AdminDocument | null> {
    return Admin.findById(id);
  }

  async findByIdWithPassword(id: string): Promise<AdminDocument | null> {
    return Admin.findById(id).select('+password');
  }

  async findAll(): Promise<AdminDocument[]> {
    return Admin.find({ isActive: true }).sort({ createdAt: -1 });
  }

  async updateById(id: string, data: Partial<AdminDocument>): Promise<AdminDocument | null> {
    return Admin.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async updateLastLogin(id: string): Promise<AdminDocument | null> {
    return Admin.findByIdAndUpdate(id, { lastLogin: new Date() }, { new: true });
  }

  async deleteById(id: string): Promise<AdminDocument | null> {
    return Admin.findByIdAndDelete(id);
  }

  async existsByEmail(email: string, excludeId?: string): Promise<boolean> {
    const query: any = { email: email.toLowerCase() };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const admin = await Admin.findOne(query);
    return !!admin;
  }
}

export const adminRepository = new AdminRepository();