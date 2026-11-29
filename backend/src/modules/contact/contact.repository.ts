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
      return Contact.create(data);
    }
    throw new Error('Database not connected');
  }

  async findAll(): Promise<ContactDocument[]> {
    if (isDbConnected()) {
      return Contact.find().sort({ createdAt: -1 }).lean<ContactDocument[]>();
    }
    throw new Error('Database not connected');
  }

  async findById(id: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      return Contact.findById(id).lean<ContactDocument>();
    }
    throw new Error('Database not connected');
  }

  async findByEmail(email: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      return Contact.findOne({ email: email.toLowerCase() }).sort({ createdAt: -1 }).lean<ContactDocument>();
    }
    return null;
  }

  async findRecentByEmail(email: string, minutes: number = 5): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      const cutoff = new Date(Date.now() - minutes * 60 * 1000);
      return Contact.findOne({
        email: email.toLowerCase(),
        createdAt: { $gte: cutoff },
      }).sort({ createdAt: -1 }).lean<ContactDocument>();
    }
    return null;
  }

  async deleteById(id: string): Promise<ContactDocument | null> {
    if (isDbConnected()) {
      return Contact.findByIdAndDelete(id).lean<ContactDocument>();
    }
    throw new Error('Database not connected');
  }
}

export const contactRepository = new ContactRepository();