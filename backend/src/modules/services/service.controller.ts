import { Request, Response } from 'express';
import { serviceService } from './service.service.js';
import { asyncHandler } from '../../shared/BaseController.js';

export const getServices = asyncHandler(async (_req: Request, res: Response) => {
  const result = await serviceService.getAllServices();
  res.json(result);
});

export const getServiceBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const result = await serviceService.getServiceBySlug(slug as string);

  if (!result.success) {
    res.status(404).json(result);
    return;
  }

  res.json(result);
});
