import mongoose, { Document } from 'mongoose';
import { CourseDocument } from './course.types.js';
declare const Course: mongoose.Model<any, {}, {}, {}, any, any> | mongoose.Model<CourseDocument, {}, {}, {}, Document<unknown, {}, CourseDocument, {}, {}> & CourseDocument & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
export default Course;
//# sourceMappingURL=course.model.d.ts.map