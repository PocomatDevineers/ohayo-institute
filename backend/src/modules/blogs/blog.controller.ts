import { Request, Response, NextFunction } from 'express';
import { blogService } from './blog.service.js';
import { CreateBlogInput, UpdateBlogInput, BlogQueryParams } from './blog.types.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { asyncHandler } from '../../shared/BaseController.js';

export const getAllBlogs = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const params: BlogQueryParams = {
      page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
      type: req.query.type as 'featured' | 'side' | 'card',
      search: req.query.search as string,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc',
    };

    // Validation
    if (params.page && (params.page < 1 || !Number.isInteger(params.page))) {
      throw ApiError.badRequest('Page must be a positive integer');
    }
    if (params.limit && (params.limit < 1 || params.limit > 100 || !Number.isInteger(params.limit))) {
      throw ApiError.badRequest('Limit must be between 1 and 100');
    }
    if (params.type && !['featured', 'side', 'card'].includes(params.type)) {
      throw ApiError.badRequest('Type must be featured, side, or card');
    }
    if (params.sortOrder && !['asc', 'desc'].includes(params.sortOrder)) {
      throw ApiError.badRequest('Sort order must be asc or desc');
    }

    const result = await blogService.getAllBlogs(params);

    res.status(200).json({
      success: true,
      data: result.blogs,
      pagination: result.pagination,
    });
  }
);

export const getBlogById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id) {
      throw ApiError.badRequest('Blog ID is required');
    }

    const blog = await blogService.getBlogById(id);

    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }

    res.status(200).json({
      success: true,
      data: blog,
    });
  }
);

export const createBlog = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { type = 'card', title, body, content, date, image = '', publicId, order = 0 } = req.body;

    console.log(req.body);

    const blogBody = body || content || '';

    // Validation
    if (!title) {
      throw ApiError.badRequest('Title is required');
    }
    if (type && !['featured', 'side', 'card'].includes(type)) {
      throw ApiError.badRequest('Type must be featured, side, or card');
    }

    const blog = await blogService.createBlog({
      type,
      title,
      body: blogBody,
      date: date || new Date().toISOString().split('T')[0],
      image,
      publicId,
      order: Number(order) || 0,
    });
   console.log('Blog created successfully:', blog._id);
    res.status(201).json({
      success: true,
      data: blog,
      message: 'Blog created successfully',
    });
  }
);

export const updateBlog = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { type, title, body, content, date, image, publicId, order } = req.body;

    if (!id) {
      throw ApiError.badRequest('Blog ID is required');
    }

    if (type && !['featured', 'side', 'card'].includes(type)) {
      throw ApiError.badRequest('Type must be featured, side, or card');
    }

    const updateData: UpdateBlogInput = {
      ...(type && { type }),
      ...(title && { title }),
      ...((body || content) && { body: body || content }),
      ...(date && { date }),
      ...(image !== undefined && { image }),
      ...(publicId !== undefined && { publicId }),
      ...(order !== undefined && { order: Number(order) }),
    };

    const blog = await blogService.updateBlog(id, updateData);

    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }

    res.status(200).json({
      success: true,
      data: blog,
      message: 'Blog updated successfully',
    });
  }
);

export const deleteBlog = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id) {
      throw ApiError.badRequest('Blog ID is required');
    }

    await blogService.deleteBlog(id);

    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully',
    });
  }
);
