import { Router } from 'express';
import { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog } from './blog.controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.middleware.js';
const router = Router();
// Public routes
router.route('/')
    .get(getBlogs);
router.route('/:id')
    .get(getBlogById);
// Admin routes (protected)
router.route('/')
    .post(requireAuth, requireRole('admin', 'super_admin'), createBlog);
router.route('/:id')
    .patch(requireAuth, requireRole('admin', 'super_admin'), updateBlog)
    .delete(requireAuth, requireRole('admin', 'super_admin'), deleteBlog);
export default router;
//# sourceMappingURL=blog.routes.js.map