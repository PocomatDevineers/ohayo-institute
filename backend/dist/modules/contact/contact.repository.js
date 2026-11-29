import Contact from './contact.model.js';
import { isDbConnected } from '../../config/database.js';
class ContactRepository {
    async create(data) {
        if (isDbConnected()) {
            return Contact.create(data);
        }
        throw new Error('Database not connected');
    }
    async findAll() {
        if (isDbConnected()) {
            return Contact.find().sort({ createdAt: -1 }).lean();
        }
        throw new Error('Database not connected');
    }
    async findById(id) {
        if (isDbConnected()) {
            return Contact.findById(id).lean();
        }
        throw new Error('Database not connected');
    }
    async findByEmail(email) {
        if (isDbConnected()) {
            return Contact.findOne({ email: email.toLowerCase() }).sort({ createdAt: -1 }).lean();
        }
        return null;
    }
    async findRecentByEmail(email, minutes = 5) {
        if (isDbConnected()) {
            const cutoff = new Date(Date.now() - minutes * 60 * 1000);
            return Contact.findOne({
                email: email.toLowerCase(),
                createdAt: { $gte: cutoff },
            }).sort({ createdAt: -1 }).lean();
        }
        return null;
    }
    async deleteById(id) {
        if (isDbConnected()) {
            return Contact.findByIdAndDelete(id).lean();
        }
        throw new Error('Database not connected');
    }
}
export const contactRepository = new ContactRepository();
//# sourceMappingURL=contact.repository.js.map