import { env } from '../config/env.js';
import { ApiError } from './error.middleware.js';
import jwt from 'jsonwebtoken';
export const requireAuth = (req, _res, next) => {
    const accessToken = req.cookies?.accessToken;
    if (!accessToken) {
        return next(ApiError.badRequest('Authentication required'));
    }
    try {
        const decoded = jwt.verify(accessToken, env.jwtAccessSecret);
        if (decoded.type !== 'access') {
            return next(ApiError.badRequest('Invalid token type'));
        }
        req.admin = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
        };
        next();
    }
    catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return next(ApiError.badRequest('Access token expired'));
        }
        if (error instanceof jwt.JsonWebTokenError) {
            return next(ApiError.badRequest('Invalid access token'));
        }
        next(error);
    }
};
export const requireRole = (...allowedRoles) => {
    return (req, _res, next) => {
        const authReq = req;
        const admin = authReq.admin;
        if (!admin) {
            return next(ApiError.badRequest('Authentication required'));
        }
        if (!allowedRoles.includes(admin.role)) {
            return next(ApiError.badRequest('Insufficient permissions'));
        }
        next();
    };
};
export const optionalAuth = (req, _res, next) => {
    const accessToken = req.cookies?.accessToken;
    if (!accessToken) {
        return next();
    }
    try {
        const decoded = jwt.verify(accessToken, env.jwtAccessSecret);
        if (decoded.type === 'access') {
            req.admin = {
                id: decoded.id,
                email: decoded.email,
                role: decoded.role,
            };
        }
    }
    catch {
        // Ignore invalid tokens for optional auth
    }
    next();
};
//# sourceMappingURL=auth.middleware.js.map