import { courseService } from './course.service.js';
export const getCourses = async (_req, res, next) => {
    try {
        const result = await courseService.getAllCourses();
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
export const getCourseByLevel = async (req, res, next) => {
    try {
        const { level } = req.params;
        const result = await courseService.getCourseByLevel(level);
        if (!result.success) {
            res.status(404).json(result);
            return;
        }
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=course.controller.js.map