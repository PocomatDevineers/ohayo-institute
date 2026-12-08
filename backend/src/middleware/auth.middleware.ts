import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.js';
import { ApiError } from './error.middleware.js';
import jwt from 'jsonwebtoken';

export interface AuthenticatedRequest extends Request {
  admin?: {
    id: string;
    email: string;
    role: string;
  };
}

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const accessToken = req.cookies?.accessToken;

  if (!accessToken) {
    return next(ApiError.unauthorized('Authentication required'));
  }

  try {
    const decoded = jwt.verify(accessToken, env.jwtAccessSecret) as {
      id: string;
      email: string;
      role: string;
      type: string;
    };

    if (decoded.type !== 'access') {
      return next(ApiError.unauthorized('Invalid token type'));
    }

    (req as AuthenticatedRequest).admin = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(ApiError.unauthorized('Access token expired'));
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return next(ApiError.unauthorized('Invalid access token'));
    }
    next(error);
  }
};

export const requireRole = (...allowedRoles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const authReq = req as AuthenticatedRequest;
    const admin = authReq.admin;

    if (!admin) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!allowedRoles.includes(admin.role)) {
      return next(ApiError.unauthorized('Insufficient permissions'));
    }

    next();
  };
};

export const optionalAuth = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const accessToken = req.cookies?.accessToken;

  if (!accessToken) {
    return next();
  }

  try {
    const decoded = jwt.verify(accessToken, env.jwtAccessSecret) as {
      id: string;
      email: string;
      role: string;
      type: string;
    };

    if (decoded.type === 'access') {
      (req as AuthenticatedRequest).admin = {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
      };
    }
  } catch {
    // Ignore invalid tokens for optional auth
  }

  next();
};