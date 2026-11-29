import Course from './course.model.js';
import { CourseDocument } from './course.types.js';
import { isDbConnected } from '../../config/database.js';

class CourseRepository {
  async findAll(): Promise<CourseDocument[]> {
    if (isDbConnected()) {
      return Course.find().sort({ order: 1 }).lean<CourseDocument[]>();
    }
    throw new Error('Database not connected');
  }

  async findByLevel(level: string): Promise<CourseDocument | null> {
    if (isDbConnected()) {
      return Course.findOne({ level: level.toUpperCase() }).lean<CourseDocument>();
    }
    return null;
  }
}

export const courseRepository = new CourseRepository();