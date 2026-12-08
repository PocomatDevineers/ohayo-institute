import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  mongoUri: string;
  clientUrl: string;
  allowedOrigins: string[];
  rateLimitWindowMs: number;
  rateLimitMaxRequests: number;
  jwtAccessSecret: string;
  jwtRefreshSecret: string;
  jwtAccessExpiry: string;
  jwtRefreshExpiry: string;
  cookieDomain?: string;
}

const requiredEnvVars = ['MONGO_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'] as const;

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

// Parse comma-separated origins from env
const parseOrigins = (originString: string): string[] => {
  return originString.split(',').map(o => o.trim()).filter(Boolean);
};

const defaultOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://localhost:5176', 'http://127.0.0.1:5176'];
const clientOrigins = process.env.CLIENT_URL ? parseOrigins(process.env.CLIENT_URL) : defaultOrigins;
const adminOrigins = process.env.ADMIN_URL ? parseOrigins(process.env.ADMIN_URL) : ['http://localhost:5174', 'http://localhost:5176'];

export const env: EnvConfig = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI!,
  clientUrl: clientOrigins[0], // keep for backward compatibility
  allowedOrigins: [...new Set([...clientOrigins, ...adminOrigins])], // deduplicated combined origins
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET!,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET!,
  jwtAccessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
  jwtRefreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
  cookieDomain: process.env.COOKIE_DOMAIN || (process.env.NODE_ENV === 'production' ? undefined : undefined), // No domain in dev = host-only cookie for exact host
};

export const isProduction = env.nodeEnv === 'production';
export const isDevelopment = env.nodeEnv === 'development';
export const isTest = env.nodeEnv === 'test';