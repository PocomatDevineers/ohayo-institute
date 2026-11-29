import { contactRepository } from './contact.repository.js';
import { ContactInput, ContactDocument, ContactResponse, ContactListResponse } from './contact.types.js';
import { ApiError } from '../../middleware/error.middleware.js';

interface SubmitContactData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

class ContactService {
  async submitContact(data: SubmitContactData): Promise<ContactResponse> {
    // Check for recent duplicate submissions (within 5 minutes)
    const recentContact = await contactRepository.findRecentByEmail(data.email, 5);
    if (recentContact) {
      return {
        success: false,
        message: 'You have recently submitted an inquiry. Please wait a few minutes before submitting again.',
        errors: { duplicate: 'Duplicate submission detected' },
      };
    }

    const contactData: Omit<ContactDocument, '_id' | 'updatedAt'> = {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone,
      topic: data.topic.trim(),
      message: data.message.trim(),
      status: 'new',
      createdAt: new Date(),
    };

    const contact = await contactRepository.create(contactData);

    return {
      success: true,
      message: `Thank you, ${data.firstName}! Your message has been received. Our team will contact you shortly.`,
      data: contact,
    };
  }

  async getAllContacts(): Promise<ContactListResponse> {
    const contacts = await contactRepository.findAll();
    return {
      success: true,
      count: contacts.length,
      data: contacts,
    };
  }

  async deleteContact(id: string): Promise<ContactResponse> {
    const contact = await contactRepository.deleteById(id);
    if (!contact) {
      throw ApiError.notFound('Contact not found');
    }
    return {
      success: true,
      message: 'Contact deleted successfully',
    };
  }
}

export const contactService = new ContactService();