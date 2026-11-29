import mongoose, { Document } from 'mongoose';
import { ServiceDocument } from './service.types.js';
declare const Service: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<ServiceDocument, {}, {}, {}, Document<unknown, {}, ServiceDocument, {}, {}> & ServiceDocument & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
export default Service;
//# sourceMappingURL=service.model.d.ts.map