import Admin from './admin.model.js';
class AdminRepository {
    async create(data) {
        const admin = new Admin(data);
        return admin.save();
    }
    async findByEmail(email) {
        return Admin.findOne({ email: email.toLowerCase() }).select('+password');
    }
    async findById(id) {
        return Admin.findById(id);
    }
    async findByIdWithPassword(id) {
        return Admin.findById(id).select('+password');
    }
    async findAll() {
        return Admin.find({ isActive: true }).sort({ createdAt: -1 });
    }
    async updateById(id, data) {
        return Admin.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    async updateLastLogin(id) {
        return Admin.findByIdAndUpdate(id, { lastLogin: new Date() }, { new: true });
    }
    async deleteById(id) {
        return Admin.findByIdAndDelete(id);
    }
    async existsByEmail(email, excludeId) {
        const query = { email: email.toLowerCase() };
        if (excludeId) {
            query._id = { $ne: excludeId };
        }
        const admin = await Admin.findOne(query);
        return !!admin;
    }
}
export const adminRepository = new AdminRepository();
//# sourceMappingURL=admin.repository.js.map