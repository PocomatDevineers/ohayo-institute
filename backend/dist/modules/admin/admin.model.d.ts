import mongoose, { Document } from 'mongoose';
import { AdminDocument } from './admin.types.js';
declare const Admin: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<AdminDocument, {}, {}, {}, Document<unknown, {}, AdminDocument, {}, {}> & AdminDocument & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default Admin;
//# sourceMappingURL=admin.model.d.ts.map