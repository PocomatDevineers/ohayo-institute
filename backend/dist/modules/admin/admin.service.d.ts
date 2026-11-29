import { LoginInput, LoginResponse, JwtTokens, TokenPayload } from './admin.types.js';
declare class AdminService {
    generateTokens(payload: Omit<TokenPayload, 'type'>): JwtTokens;
    private getCookieOptions;
    login(input: LoginInput): Promise<LoginResponse>;
    refreshAccessToken(refreshToken: string): Promise<{
        accessToken: string;
    }>;
    logout(): Promise<void>;
    getAccessTokenCookieOptions(): {
        httpOnly: boolean;
        secure: boolean;
        sameSite: "lax" | "none";
        maxAge: number;
        domain: string;
        path: string;
    };
    getRefreshTokenCookieOptions(): {
        httpOnly: boolean;
        secure: boolean;
        sameSite: "lax" | "none";
        maxAge: number;
        domain: string;
        path: string;
    };
    getClearCookieOptions(): {
        httpOnly: boolean;
        secure: boolean;
        sameSite: "lax" | "none";
        maxAge: number;
        domain: string;
        path: string;
    };
}
export declare const adminService: AdminService;
export {};
//# sourceMappingURL=admin.service.d.ts.map