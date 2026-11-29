import Contact, { ContactDocument } from './contact.model.js';
import { isDbConnected } from '../../config/database.js';

interface CreateContactData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  status: 'new';
  createdAt: Date;
}

class ContactRepository {
  async create(data: CreateContactData): Promise<ContactDocument> {
    if (isDbConnected()) {
      const contact = new Contact(data);
      return contact.save();
    }
    throw new Error('Database not connected');
  }

  async findAll(): Promise<ContactDocument[]> {
    if (isDbConnected()) {
      const contacts = await (Contact as any).find().sort({ createdAt: -1 }).lean().exec();
      return contacts as ContactDocument[];
    }
    throw new Error('Database not connected');
  }

  async findById(id: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      const contact = await (Contact as any).findById(id).lean().exec();
      return contact as ContactDocument | null;
    }
    throw new Error('Database not connected');
  }

  async findByEmail(email: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      const contact = await (Contact as any).findOne({ email: email.toLowerCase() }).sort({ createdAt: -1 }).lean().exec();
      return contact as ContactDocument | null;
    }
    return null;
  }

  async findRecentByEmail(email: string, minutes: number = 5): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      const cutoff = new Date(Date.now() - minutes * 60 * 1000);
      const contact = await (Contact as any).findOne({
        email: email.toLowerCase(),
        createdAt: { $gte: cutoff },
      }).sort({ createdAt: -1 }).lean().exec();
      return contact as ContactDocument | null;
    }
    return null;
  }

  async deleteById(id: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      const contact = await (Contact as any).findByIdAndDelete(id).lean().exec();
      return contact as ContactDocument | null;
    }
    throw new Error('Database not connected');
  }
}

export const contactRepository = new ContactRepository();