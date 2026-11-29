import { ContactDocument } from './contact.model.js';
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
declare class ContactRepository {
    create(data: CreateContactData): Promise<ContactDocument>;
    findAll(): Promise<ContactDocument[]>;
    findById(id: string): Promise<ContactDocument | null>;
    findByEmail(email: string): Promise<ContactDocument | null>;
    findRecentByEmail(email: string, minutes?: number): Promise<ContactDocument | null>;
    deleteById(id: string): Promise<ContactDocument | null>;
}
export declare const contactRepository: ContactRepository;
export {};
//# sourceMappingURL=contact.repository.d.ts.map