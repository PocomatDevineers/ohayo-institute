interface EnvConfig {
    port: number;
    nodeEnv: string;
    mongoUri: string;
    clientUrl: string;
    rateLimitWindowMs: number;
    rateLimitMaxRequests: number;
    jwtAccessSecret: string;
    jwtRefreshSecret: string;
    jwtAccessExpiry: string;
    jwtRefreshExpiry: string;
    cookieDomain?: string;
}
export declare const env: EnvConfig;
export declare const isProduction: boolean;
export declare const isDevelopment: boolean;
export declare const isTest: boolean;
export {};
//# sourceMappingURL=env.d.ts.map