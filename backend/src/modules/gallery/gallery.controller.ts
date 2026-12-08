import { Request, Response } from 'express';
import { galleryService } from './gallery.service.js';
import { CreateGalleryInput, UpdateGalleryInput, GalleryQueryParams } from './gallery.types.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { asyncHandler } from '../../shared/BaseController.js';

export const getGalleries = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const category = req.query.category as string;
  const search = req.query.search as string;
  const featured = req.query.featured === 'true' ? true : req.query.featured === 'false' ? false : undefined;
  const sortBy = req.query.sortBy as string;
  const sortOrder = req.query.sortOrder as 'asc' | 'desc';

  // Validate pagination parameters
  if (page < 1) throw ApiError.badRequest('Page must be a positive integer');
  if (limit < 1) throw ApiError.badRequest('Limit must be at least 1');
  if (limit > 100) throw ApiError.badRequest('Limit must not exceed 100');

  const params: GalleryQueryParams = { page, limit, category, search, featured, sortBy, sortOrder };

  const result = await galleryService.getAllGalleries(params);
  res.json(result);
});

export const getGalleryById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await galleryService.getGalleryById(id as string);
  res.json(result);
});

export const createGallery = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body as CreateGalleryInput;

  if (!data.title || !data.category || !data.imageUrl) {
    throw ApiError.badRequest('Title, category, and image URL are required');
  }

  const result = await galleryService.createGallery(data);
  res.status(201).json(result);
});

export const updateGallery = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body as UpdateGalleryInput;
  const result = await galleryService.updateGallery(id as string, data);
  res.json(result);
});

export const deleteGallery = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await galleryService.deleteGallery(id as string);
  res.json(result);
});

export const getGalleryCategories = asyncHandler(async (_req: Request, res: Response) => {
  const result = await galleryService.getCategories();
  res.json(result);
});