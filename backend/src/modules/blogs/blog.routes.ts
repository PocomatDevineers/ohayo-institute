import { Router } from 'express';
import { getBlogs, getBlogById } from './blog.controller.js';

const router = Router();

router.route('/')
  .get(getBlogs);

router.route('/:id')
  .get(getBlogById);

export default router;