import app from './app.js';
import { env } from './config/env.js';
const PORT = env.port;
const server = app.listen(PORT, () => {
    console.log('\n======================================================');
    console.log(`🚀 Ohayo Institute Backend Server running on port ${PORT}`);
    console.log(`📡 API Health Check: http://localhost:${PORT}/api/health`);
    console.log(`📚 API Root: http://localhost:${PORT}/api`);
    console.log(`📖 API Documentation: http://localhost:${PORT}/api/docs`);
    console.log('======================================================\n');
});
// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n[Server] SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('[Server] Closed');
        process.exit(0);
    });
});
process.on('SIGTERM', () => {
    console.log('\n[Server] SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('[Server] Closed');
        process.exit(0);
    });
});
export default server;
//# sourceMappingURL=server.js.map