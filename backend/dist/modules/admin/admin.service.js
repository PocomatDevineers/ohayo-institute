import { adminRepository } from './admin.repository.js';
import { env } from '../../config/env.js';
import { ApiError } from '../../middleware/error.middleware.js';
import jwt from 'jsonwebtoken';
import ms from 'ms';
class AdminService {
    generateTokens(payload) {
        const accessToken = jwt.sign({ ...payload, type: 'access' }, env.jwtAccessSecret, { expiresIn: env.jwtAccessExpiry });
        const refreshToken = jwt.sign({ ...payload, type: 'refresh' }, env.jwtRefreshSecret, { expiresIn: env.jwtRefreshExpiry });
        return { accessToken, refreshToken };
    }
    getCookieOptions(maxAge) {
        const isProd = env.nodeEnv === 'production';
        return {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'none' : 'lax',
            maxAge,
            domain: env.cookieDomain,
            path: '/',
        };
    }
    async login(input) {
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
    async refreshAccessToken(refreshToken) {
        try {
            const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret);
            if (decoded.type !== 'refresh') {
                throw ApiError.badRequest('Invalid token type');
            }
            const admin = await adminRepository.findById(decoded.id);
            if (!admin || !admin.isActive) {
                throw ApiError.badRequest('Admin not found or deactivated');
            }
            const tokens = this.generateTokens({
                id: admin._id.toString(),
                email: admin.email,
                role: admin.role,
            });
            return { accessToken: tokens.accessToken };
        }
        catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw ApiError.badRequest('Refresh token expired');
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw ApiError.badRequest('Invalid refresh token');
            }
            throw error;
        }
    }
    async logout() {
        // Client-side cookie clearing handled by controller
    }
    getAccessTokenCookieOptions() {
        const maxAge = ms(env.jwtAccessExpiry || '15m');
        return this.getCookieOptions(maxAge);
    }
    getRefreshTokenCookieOptions() {
        const maxAge = ms(env.jwtRefreshExpiry || '7d');
        return this.getCookieOptions(maxAge);
    }
    getClearCookieOptions() {
        const isProd = env.nodeEnv === 'production';
        return {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'none' : 'lax',
            maxAge: 0,
            domain: env.cookieDomain,
            path: '/',
        };
    }
}
export const adminService = new AdminService();
//# sourceMappingURL=admin.service.js.map