import { Request, Response, NextFunction } from 'express';
import { blogService } from './blog.service.js';
import { BlogResponse, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
import { ApiError } from '../../middleware/error.middleware.js';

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
    const result = await blogService.getBlogById(id as string);

    if (!result.success) {
      res.status(404).json(result);
      return;
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const data = req.body as CreateBlogInput;

    if (!data.type || !data.title || !data.body || !data.date || !data.image || data.order === undefined) {
      throw ApiError.badRequest('All fields are required');
    }

    const result = await blogService.createBlog(data);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const data = req.body as UpdateBlogInput;

    const result = await blogService.updateBlog(id as string, data);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await blogService.deleteBlog(id as string);
    res.json(result);
  } catch (error) {
    next(error);
  }
};