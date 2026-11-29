import { env } from '../config/env.js';
class Logger {
    formatEntry(level, message, meta) {
        return {
            timestamp: new Date().toISOString(),
            level,
            message,
            meta: env.nodeEnv === 'production' ? this.sanitize(meta) : meta,
        };
    }
    sanitize(meta) {
        if (!meta)
            return undefined;
        const sanitized = { ...meta };
        const sensitiveKeys = ['password', 'token', 'secret', 'authorization', 'email', 'phone'];
        for (const key of Object.keys(sanitized)) {
            if (sensitiveKeys.some((sk) => key.toLowerCase().includes(sk))) {
                sanitized[key] = '[REDACTED]';
            }
        }
        return sanitized;
    }
    info(message, meta) {
        console.log(JSON.stringify(this.formatEntry('info', message, meta)));
    }
    warn(message, meta) {
        console.warn(JSON.stringify(this.formatEntry('warn', message, meta)));
    }
    error(message, meta) {
        console.error(JSON.stringify(this.formatEntry('error', message, meta)));
    }
    debug(message, meta) {
        if (env.nodeEnv === 'development') {
            console.debug(JSON.stringify(this.formatEntry('debug', message, meta)));
        }
    }
}
export const logger = new Logger();
//# sourceMappingURL=logger.js.map