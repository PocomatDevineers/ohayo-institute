import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { LoginInput } from './admin.types.js';

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body as LoginInput;

    if (!email || !password) {
      throw ApiError.badRequest('Email and password are required');
    }

    const result = await adminService.login({ email, password });

    const tokens = adminService.generateTokens({
      id: result.data!.admin.id,
      email: result.data!.admin.email,
      role: result.data!.admin.role,
    });

    res.cookie('accessToken', tokens.accessToken, adminService.getAccessTokenCookieOptions());
    res.cookie('refreshToken', tokens.refreshToken, adminService.getRefreshTokenCookieOptions());

    res.json(result);
  } catch (error) {
    next(error);
  }
};




export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw ApiError.badRequest('Refresh token not provided');
    }

    const { accessToken } = await adminService.refreshAccessToken(refreshToken);

    res.cookie('accessToken', accessToken, adminService.getAccessTokenCookieOptions());
    res.json({ success: true, message: 'Token refreshed' });
  } catch (error) {
    next(error);
  }
};



export const logout = async (
  _req: Request,
  res: Response,
  _next: NextFunction
): Promise<void> => {
  res.clearCookie('accessToken', adminService.getClearCookieOptions());
  res.clearCookie('refreshToken', adminService.getClearCookieOptions());
  res.json({ success: true, message: 'Logged out successfully' });
};



export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const admin = (req as any).admin;
    if (!admin) {
      throw ApiError.badRequest('Not authenticated');
    }

    res.json({
      success: true,
      data: {
        admin: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: admin.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};