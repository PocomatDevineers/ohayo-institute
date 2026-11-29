import Course from './course.model.js';
import { CourseDocument } from './course.types.js';
import { isDbConnected } from '../../config/database.js';

class CourseRepository {
  async findAll(): Promise<CourseDocument[]> {
    if (isDbConnected()) {
      const courses = await (Course as any).find().sort({ order: 1 }).lean().exec();
      return courses as CourseDocument[];
    }
    throw new Error('Database not connected');
  }

  async findByLevel(level: string): Promise<CourseDocument | null> {
    if (isDbConnected()) {
      const course = await (Course as any).findOne({ level: level.toUpperCase() }).lean().exec();
      return course as CourseDocument | null;
    }
    return null;
  }
}

export const courseRepository = new CourseRepository();