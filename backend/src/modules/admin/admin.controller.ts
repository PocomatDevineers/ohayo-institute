import { Request, Response } from 'express';
import { adminService } from './admin.service.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { LoginInput, UpdateInput } from './admin.types.js';
import { asyncHandler } from '../../shared/BaseController.js';



export const login = asyncHandler(async (req: Request, res: Response) => {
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
});



export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw ApiError.unauthorized('Refresh token not provided');
  }

  const { accessToken } = await adminService.refreshAccessToken(refreshToken);

  res.cookie('accessToken', accessToken, adminService.getAccessTokenCookieOptions());
  res.json({ success: true, message: 'Token refreshed' });
});



export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie('accessToken', adminService.getClearCookieOptions());
  res.clearCookie('refreshToken', adminService.getClearCookieOptions());
  res.json({ success: true, message: 'Logged out successfully' });
});



export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const admin = (req as any).admin;
  if (!admin) {
    throw ApiError.unauthorized('Not authenticated');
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
});


export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const admin = (req as any).admin;

  if (!admin) {
    throw ApiError.badRequest('You are unable to update email');
  }

  const { id, email } = req.body as UpdateInput;

  if (!email) {
    throw ApiError.badRequest('Email is required');
  }

  const result = await adminService.UpdateProfile({ id, email });

  res.json(result);


})