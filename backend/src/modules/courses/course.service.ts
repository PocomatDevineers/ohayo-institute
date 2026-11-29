import { courseRepository } from './course.repository.js';
import { CourseDocument, CourseResponse } from './course.types.js';
import { coursesData } from '../../seed/seedData.js';

class CourseService {
  async getAllCourses(): Promise<CourseResponse> {
    try {
      const courses = await courseRepository.findAll();
      if (courses.length > 0) {
        return { success: true, count: courses.length, data: courses };
      }
    } catch {
      // Fall back to seed data
    }

    return { success: true, count: coursesData.length, data: coursesData as unknown as CourseDocument[] };
  }

  async getCourseByLevel(level: string): Promise<CourseResponse> {
    try {
      const course = await courseRepository.findByLevel(level);
      if (course) {
        return { success: true, data: course };
      }
    } catch {
      // Fall back to seed data
    }

    const fallback = coursesData.find((c: any) => c.level.toUpperCase() === level.toUpperCase());
    if (!fallback) {
      return {
        success: false,
        message: `Course level '${level}' not found`,
        data: [],
      };
    }

    return { success: true, data: fallback as unknown as CourseDocument };
  }
}

export const courseService = new CourseService();