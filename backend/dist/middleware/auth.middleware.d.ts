import { Request, Response, NextFunction } from 'express';
export interface AuthenticatedRequest extends Request {
    admin?: {
        id: string;
        email: string;
        role: string;
    };
}
export declare const requireAuth: (req: Request, _res: Response, next: NextFunction) => void;
export declare const requireRole: (...allowedRoles: string[]) => (req: Request, _res: Response, next: NextFunction) => void;
export declare const optionalAuth: (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map