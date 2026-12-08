import { adminRepository } from './admin.repository.js';
import { AdminDocument, LoginInput, LoginResponse, JwtTokens, TokenPayload } from './admin.types.js';
import { env } from '../../config/env.js';
import { ApiError } from '../../middleware/error.middleware.js';
import jwt from 'jsonwebtoken';
import ms from 'ms';

class AdminService {

  generateTokens(payload: Omit<TokenPayload, 'type'>): JwtTokens {
    const accessToken = jwt.sign(
      { ...payload, type: 'access' },
      env.jwtAccessSecret,
      { expiresIn: env.jwtAccessExpiry as jwt.SignOptions['expiresIn'] }
    );

    const refreshToken = jwt.sign(
      { ...payload, type: 'refresh' },
      env.jwtRefreshSecret,
      { expiresIn: env.jwtRefreshExpiry as jwt.SignOptions['expiresIn'] }
    );

    return { accessToken, refreshToken };
  }

  private getCookieOptions(maxAge: number) {
    const isProd = env.nodeEnv === 'production';

    const options: Record<string, any> = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? ('none' as const) : ('lax' as const),
      maxAge,
      path: '/',
    };

    // Only add domain in production when explicitly configured
    if (env.cookieDomain) {
      options.domain = env.cookieDomain;
    }

    return options;
  }

  async login(input: LoginInput): Promise<LoginResponse> {
    const admin = await adminRepository.findByEmail(input.email);

    if (!admin) {
      throw ApiError.badRequest('Invalid credentials');
    }

    if (!admin.isActive) {
      throw ApiError.badRequest('Account is deactivated');
    }

    const isMatch = await admin.comparePassword(input.password);
    if (!isMatch) {
      throw ApiError.badRequest('Invalid credentials');
    }

    await adminRepository.updateLastLogin(admin._id.toString());

    const tokens = this.generateTokens({
      id: admin._id.toString(),
      email: admin.email,
      role: admin.role,
    });

    return {
      success: true,
      message: 'Login successful',
      data: {
        admin: {
          id: admin._id.toString(),
          email: admin.email,
          name: admin.name,
          role: admin.role,
        },
      },
    };
  }

  async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as TokenPayload;

      if (decoded.type !== 'refresh') {
        throw ApiError.unauthorized('Invalid token type');
      }

      const admin = await adminRepository.findById(decoded.id);
      if (!admin || !admin.isActive) {
        throw ApiError.unauthorized('Admin not found or deactivated');
      }

      const tokens = this.generateTokens({
        id: admin._id.toString(),
        email: admin.email,
        role: admin.role,
      });

      return { accessToken: tokens.accessToken };
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw ApiError.unauthorized('Refresh token expired');
      }
      if (error instanceof jwt.JsonWebTokenError) {
        throw ApiError.unauthorized('Invalid refresh token');
      }
      throw error;
    }
  }

  async logout(): Promise<void> {
    // Client-side cookie clearing handled by controller
  }

  getAccessTokenCookieOptions() {
    const maxAge = ms(String(env.jwtAccessExpiry) || '15m');
    return this.getCookieOptions(maxAge);
  }

  getRefreshTokenCookieOptions() {
    const maxAge = ms(String(env.jwtRefreshExpiry) || '7d');
    return this.getCookieOptions(maxAge);
  }

  getClearCookieOptions() {
    const isProd = env.nodeEnv === 'production';
    const options: Record<string, any> = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? ('none' as const) : ('lax' as const),
      maxAge: 0,
      path: '/',
    };

    // Only add domain in production when explicitly configured
    if (env.cookieDomain) {
      options.domain = env.cookieDomain;
    }

    return options;
  }


}

export const adminService = new AdminService();