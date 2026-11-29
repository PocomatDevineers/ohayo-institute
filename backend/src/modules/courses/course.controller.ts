import { Request, Response, NextFunction } from 'express';
import { courseService } from './course.service.js';
import { CourseResponse } from './course.types.js';

export const getCourses = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await courseService.getAllCourses();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getCourseByLevel = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { level } = req.params;
    const result = await courseService.getCourseByLevel(level as string);

    if (!result.success) {
      res.status(404).json(result);
      return;
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};