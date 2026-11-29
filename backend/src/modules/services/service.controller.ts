import { Request, Response, NextFunction } from 'express';
import { serviceService } from './service.service.js';
import { ServiceResponse } from './service.types.js';

export const getServices = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.getAllServices();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getServiceBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;
    const result = await serviceService.getServiceBySlug(slug as string);

    if (!result.success) {
      res.status(404).json(result);
      return;
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};