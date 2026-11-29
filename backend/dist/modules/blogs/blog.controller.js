import { blogService } from './blog.service.js';
import { ApiError } from '../../middleware/error.middleware.js';
export const getBlogs = async (req, res, next) => {
    try {
        const { type } = req.query;
        const result = await blogService.getAllBlogs(type);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
export const getBlogById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await blogService.getBlogById(id);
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
export const createBlog = async (req, res, next) => {
    try {
        const data = req.body;
        if (!data.type || !data.title || !data.body || !data.date || !data.image || data.order === undefined) {
            throw ApiError.badRequest('All fields are required');
        }
        const result = await blogService.createBlog(data);
        res.status(201).json(result);
    }
    catch (error) {
        next(error);
    }
};
export const updateBlog = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const result = await blogService.updateBlog(id, data);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
export const deleteBlog = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await blogService.deleteBlog(id);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=blog.controller.js.map