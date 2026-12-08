import { Request, Response, NextFunction } from 'express';
import { testimonialService } from './testimonial.service.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { asyncHandler } from '../../shared/BaseController.js';
import { CreateTestimonialInput, UpdateTestimonialInput, TestimonialQueryParams } from './testimonial.types.js';

export const getAllTestimonials = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const params: TestimonialQueryParams = {
      page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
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
    if (params.sortOrder && !['asc', 'desc'].includes(params.sortOrder)) {
      throw ApiError.badRequest('Sort order must be asc or desc');
    }

    const result = await testimonialService.getAllTestimonials(params);

    res.status(200).json({
      success: true,
      data: result.testimonials,
      pagination: result.pagination,
    });
  }
);

export const getTestimonialById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id) {
      throw ApiError.badRequest('Testimonial ID is required');
    }

    const testimonial = await testimonialService.getTestimonialById(id);

    if (!testimonial) {
      throw ApiError.notFound('Testimonial not found');
    }

    res.status(200).json({
      success: true,
      data: testimonial,
    });
  }
);

export const createTestimonial = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, avatar, publicId, quote, rating, order } = req.body as CreateTestimonialInput;

    // Validation
    if (!name || !quote) {
      throw ApiError.badRequest('Name and quote are required');
    }
    if (rating && (rating < 1 || rating > 5)) {
      throw ApiError.badRequest('Rating must be between 1 and 5');
    }

    const testimonial = await testimonialService.createTestimonial({
      name,
      avatar: avatar || '',
      publicId,
      quote,
      rating: rating || 5,
      order: order || 0,
    });

    res.status(201).json({
      success: true,
      data: testimonial,
      message: 'Testimonial created successfully',
    });
  }
);

export const updateTestimonial = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { name, avatar, publicId, quote, rating, order } = req.body as UpdateTestimonialInput;

    if (!id) {
      throw ApiError.badRequest('Testimonial ID is required');
    }

    // Validate rating if provided
    if (rating && (rating < 1 || rating > 5)) {
      throw ApiError.badRequest('Rating must be between 1 and 5');
    }

    const testimonial = await testimonialService.updateTestimonial(id, {
      name,
      avatar,
      publicId,
      quote,
      rating,
      order,
    });

    if (!testimonial) {
      throw ApiError.notFound('Testimonial not found');
    }

    res.status(200).json({
      success: true,
      data: testimonial,
      message: 'Testimonial updated successfully',
    });
  }
);

export const deleteTestimonial = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id) {
      throw ApiError.badRequest('Testimonial ID is required');
    }

    await testimonialService.deleteTestimonial(id);

    res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully',
    });
  }
);