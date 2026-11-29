import { Router } from 'express';
import { createContact, getContacts, deleteContact } from './contact.controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.middleware.js';
const router = Router();
// Public route
router.route('/')
    .post(createContact);
// Admin routes (protected)
router.route('/')
    .get(requireAuth, requireRole('admin', 'super_admin'), getContacts);
router.route('/:id')
    .delete(requireAuth, requireRole('admin', 'super_admin'), deleteContact);
export default router;
//# sourceMappingURL=contact.routes.js.map