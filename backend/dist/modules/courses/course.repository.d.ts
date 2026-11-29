import { CourseDocument } from './course.types.js';
declare class CourseRepository {
    findAll(): Promise<CourseDocument[]>;
    findByLevel(level: string): Promise<CourseDocument | null>;
}
export declare const courseRepository: CourseRepository;
export {};
//# sourceMappingURL=course.repository.d.ts.map