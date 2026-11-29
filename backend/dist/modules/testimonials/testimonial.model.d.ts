import mongoose, { Document } from 'mongoose';
import { TestimonialDocument } from './testimonial.types.js';
declare const Testimonial: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<TestimonialDocument, {}, {}, {}, Document<unknown, {}, TestimonialDocument, {}, {}> & TestimonialDocument & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
export default Testimonial;
//# sourceMappingURL=testimonial.model.d.ts.map