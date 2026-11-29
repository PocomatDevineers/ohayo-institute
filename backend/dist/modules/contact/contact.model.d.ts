import mongoose, { Document } from 'mongoose';
import { ContactDocument } from './contact.types.js';
declare const Contact: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<ContactDocument, {}, {}, {}, Document<unknown, {}, ContactDocument, {}, {}> & ContactDocument & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
export { Contact, ContactDocument };
export default Contact;
//# sourceMappingURL=contact.model.d.ts.map