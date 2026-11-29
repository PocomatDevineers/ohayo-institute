import { CourseResponse } from './course.types.js';
declare class CourseService {
    getAllCourses(): Promise<CourseResponse>;
    getCourseByLevel(level: string): Promise<CourseResponse>;
}
export declare const courseService: CourseService;
export {};
//# sourceMappingURL=course.service.d.ts.map