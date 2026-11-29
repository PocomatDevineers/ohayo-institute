import { Router } from 'express';
import { login, refresh, logout, getMe } from './admin.controller.js';
import { requireAuth } from '../../middleware/auth.middleware.js';
const router = Router();
// Public routes
router.post('/login', login);
router.post('/refresh', refresh);
// Protected routes
router.post('/logout', requireAuth, logout);
router.get('/me', requireAuth, getMe);
export default router;
//# sourceMappingURL=admin.routes.js.map