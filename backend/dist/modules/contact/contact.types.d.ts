export interface ContactInput {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    topic: string;
    message: string;
}
export interface ContactDocument extends ContactInput {
    _id: string;
    status: 'new' | 'in_review' | 'contacted';
    createdAt: Date;
    updatedAt: Date;
}
export interface ContactResponse {
    success: boolean;
    message: string;
    data?: ContactDocument;
    errors?: Record<string, string>;
}
export interface ContactListResponse {
    success: boolean;
    count: number;
    data: ContactDocument[];
}
//# sourceMappingURL=contact.types.d.ts.map