import { Router } from 'express';
import { getServices, getServiceBySlug } from './service.controller.js';
const router = Router();
router.route('/')
    .get(getServices);
router.route('/:slug')
    .get(getServiceBySlug);
export default router;
//# sourceMappingURL=service.routes.js.map