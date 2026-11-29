import { Router } from 'express';
import { getCourses, getCourseByLevel } from './course.controller.js';
const router = Router();
router.route('/')
    .get(getCourses);
router.route('/:level')
    .get(getCourseByLevel);
export default router;
//# sourceMappingURL=course.routes.js.map