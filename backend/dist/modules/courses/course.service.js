import { courseRepository } from './course.repository.js';
import { coursesData } from '../../seed/seedData.js';
class CourseService {
    async getAllCourses() {
        try {
            const courses = await courseRepository.findAll();
            if (courses.length > 0) {
                return { success: true, count: courses.length, data: courses };
            }
        }
        catch {
            // Fall back to seed data
        }
        return { success: true, count: coursesData.length, data: coursesData };
    }
    async getCourseByLevel(level) {
        try {
            const course = await courseRepository.findByLevel(level);
            if (course) {
                return { success: true, data: course };
            }
        }
        catch {
            // Fall back to seed data
        }
        const fallback = coursesData.find((c) => c.level.toUpperCase() === level.toUpperCase());
        if (!fallback) {
            return {
                success: false,
                message: `Course level '${level}' not found`,
                data: [],
            };
        }
        return { success: true, data: fallback };
    }
}
export const courseService = new CourseService();
//# sourceMappingURL=course.service.js.map