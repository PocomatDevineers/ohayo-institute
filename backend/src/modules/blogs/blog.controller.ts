import { Request, Response, NextFunction } from 'express';
import { blogService } from './blog.service.js';
import { BlogResponse } from './blog.types.js';

export const getBlogs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { type } = req.query;
    const result = await blogService.getAllBlogs(type as string | undefined);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getBlogById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await blogService.getBlogById(id);

    if (!result.success) {
      res.status(404).json(result);
      return;
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};