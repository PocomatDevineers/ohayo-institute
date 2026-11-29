import { env } from '../config/env.js';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  meta?: Record<string, unknown>;
}

class Logger {
  private formatEntry(level: LogLevel, message: string, meta?: Record<string, unknown>): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      meta: env.nodeEnv === 'production' ? this.sanitize(meta) : meta,
    };
  }

  private sanitize(meta?: Record<string, unknown>): Record<string, unknown> | undefined {
    if (!meta) return undefined;
    const sanitized = { ...meta };
    const sensitiveKeys = ['password', 'token', 'secret', 'authorization', 'email', 'phone'];
    for (const key of Object.keys(sanitized)) {
      if (sensitiveKeys.some((sk) => key.toLowerCase().includes(sk))) {
        sanitized[key] = '[REDACTED]';
      }
    }
    return sanitized;
  }

  info(message: string, meta?: Record<string, unknown>): void {
    console.log(JSON.stringify(this.formatEntry('info', message, meta)));
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    console.warn(JSON.stringify(this.formatEntry('warn', message, meta)));
  }

  error(message: string, meta?: Record<string, unknown>): void {
    console.error(JSON.stringify(this.formatEntry('error', message, meta)));
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    if (env.nodeEnv === 'development') {
      console.debug(JSON.stringify(this.formatEntry('debug', message, meta)));
    }
  }
}

export const logger = new Logger();