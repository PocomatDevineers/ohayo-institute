import { ContactResponse, ContactListResponse } from './contact.types.js';
interface SubmitContactData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    topic: string;
    message: string;
}
declare class ContactService {
    submitContact(data: SubmitContactData): Promise<ContactResponse>;
    getAllContacts(): Promise<ContactListResponse>;
    deleteContact(id: string): Promise<ContactResponse>;
}
export declare const contactService: ContactService;
export {};
//# sourceMappingURL=contact.service.d.ts.map