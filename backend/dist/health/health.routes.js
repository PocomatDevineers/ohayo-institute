import { Router } from 'express';
import { isDbConnected } from '../config/database.js';
const router = Router();
router.get('/health', (_req, res) => {
    res.json({
        status: 'online',
        timestamp: new Date().toISOString(),
        database: isDbConnected() ? 'connected' : 'fallback-mode',
        message: 'Ohayo Educational Institute MERN API is healthy',
    });
});
router.get('/', (_req, res) => {
    res.json({
        message: 'Welcome to Ohayo Educational Institute API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            services: '/api/services',
            courses: '/api/courses',
            blogs: '/api/blogs',
            testimonials: '/api/testimonials',
            contact: '/api/contact',
            docs: '/api/docs',
        },
    });
});
export default router;
//# sourceMappingURL=health.routes.js.map