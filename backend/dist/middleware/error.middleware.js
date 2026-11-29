import { env } from '../config/env.js';
export class ApiError extends Error {
    statusCode;
    message;
    errors;
    isOperational;
    constructor(statusCode, message, errors, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, ApiError.prototype);
    }
    static badRequest(message, errors) {
        return new ApiError(400, message, errors);
    }
    static notFound(message) {
        return new ApiError(404, message);
    }
    static internal(message = 'Internal Server Error') {
        return new ApiError(500, message, undefined, false);
    }
}
export const notFound = (req, _res, next) => {
    const error = new ApiError(404, `Route not found - ${req.originalUrl}`);
    next(error);
};
export const errorHandler = (err, _req, res, _next) => {
    if (err instanceof ApiError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors,
            stack: env.nodeEnv === 'production' ? null : err.stack,
        });
        return;
    }
    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = {};
        const validationError = err;
        Object.values(validationError.errors).forEach((e) => {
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
    if (err.name === 'MongoServerError' && err.code === 11000) {
        res.status(400).json({
            success: false,
            message: 'Duplicate entry',
            stack: env.nodeEnv === 'production' ? null : err.stack,
        });
        return;
    }
    // Unknown error
    console.error('[Error]', err);
    res.status(500).json({
        success: false,
        message: env.nodeEnv === 'production' ? 'Internal Server Error' : err.message,
        stack: env.nodeEnv === 'production' ? null : err.stack,
    });
};
//# sourceMappingURL=error.middleware.js.map