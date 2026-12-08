import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.js';

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public override message: string,
    public errors?: Record<string, string>,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static unauthorized(message = 'Unauthorized'): ApiError {
    return new ApiError(401, message);
  }

  static badRequest(message: string, errors?: Record<string, string>): ApiError {
    return new ApiError(400, message, errors);
  }

  static notFound(message: string): ApiError {
    return new ApiError(404, message);
  }

  static internal(message = 'Internal Server Error'): ApiError {
    return new ApiError(500, message, undefined, false);
  }
}

/**
 * Route not found handler - 404 for undefined routes
 */
export const notFound = (req: Request, _res: Response, next: NextFunction): void => {
  const error = new ApiError(404, `Route not found - ${req.originalUrl}`);
  next(error);
};

/**
 * Global error handler - sends user-friendly production error messages
 */
export const errorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof ApiError) {
    // Operational errors - send structured response
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors,
      // In production, hide stack trace; in development, include it
      stack: env.nodeEnv === 'production' ? null : err.stack,
    });
    return;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors: Record<string, string> = {};
    const validationError = err as any;
    Object.values(validationError.errors).forEach((e: any) => {
      errors[e.path] = e.message;
    });
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
      stack: env.nodeEnv === 'production' ? null : err.stack,
    });
    return;
  }

  // Mongoose duplicate key error
  if (err.name === 'MongoServerError' && (err as any).code === 11000) {
    res.status(400).json({
      success: false,
      message: 'Duplicate entry',
      stack: env.nodeEnv === 'production' ? null : err.stack,
    });
    return;
  }

  // Unknown/error - log and send generic message
  console.error('[Error]', err);
  res.status(500).json({
    success: false,
    message: env.nodeEnv === 'production' ? 'Internal Server Error' : err.message,
    stack: env.nodeEnv === 'production' ? null : err.stack,
  });
};