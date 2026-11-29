import { Request, Response, NextFunction } from 'express';
export declare class ApiError extends Error {
    statusCode: number;
    message: string;
    errors?: Record<string, string>;
    isOperational: boolean;
    constructor(statusCode: number, message: string, errors?: Record<string, string>, isOperational?: boolean);
    static badRequest(message: string, errors?: Record<string, string>): ApiError;
    static notFound(message: string): ApiError;
    static internal(message?: string): ApiError;
}
export declare const notFound: (req: Request, _res: Response, next: NextFunction) => void;
export declare const errorHandler: (err: Error | ApiError, _req: Request, res: Response, _next: NextFunction) => void;
//# sourceMappingURL=error.middleware.d.ts.map