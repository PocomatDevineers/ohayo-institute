import mongoose, { Document } from 'mongoose';
import { BlogDocument } from './blog.types.js';
declare const Blog: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<BlogDocument, {}, {}, {}, Document<unknown, {}, BlogDocument, {}, {}> & BlogDocument & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
export default Blog;
//# sourceMappingURL=blog.model.d.ts.map