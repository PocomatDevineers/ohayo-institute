import { Router } from 'express';
import { getGalleries, getGalleryById, getGalleryCategories, createGallery, updateGallery, deleteGallery } from './gallery.controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.middleware.js';

/**
 * @swagger
 * /api/gallery:
 *   get:
 *     summary: Get all gallery items with pagination, search, and filtering
 *     tags: [Gallery]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Items per page
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in title, caption, or category
 *       - in: query
 *         name: featured
 *         schema:
 *           type: boolean
 *         description: Filter by featured status
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [createdAt, updatedAt, title, order, category]
 *           default: createdAt
 *         description: Sort field
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort order
 *     responses:
 *       200:
 *         description: List of gallery items with pagination
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GalleryListResponse'
 *       400:
 *         description: Invalid query parameters
 *   get /categories:
 *     summary: Get all gallery categories
 *     tags: [Gallery]
 *     responses:
 *       200:
 *         description: List of unique categories
 *   get /{id}:
 *     summary: Get gallery item by ID
 *     tags: [Gallery]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Gallery item details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GalleryResponse'
 *       404:
 *         description: Gallery item not found
 *   post:
 *     summary: Create a new gallery item (Admin only)
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GalleryInput'
 *     responses:
 *       201:
 *         description: Gallery item created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GalleryResponse'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *   patch /{id}:
 *     summary: Update a gallery item (Admin only)
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GalleryInput'
 *     responses:
 *       200:
 *         description: Gallery item updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GalleryResponse'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Gallery item not found
 *   delete /{id}:
 *     summary: Delete a gallery item (Admin only)
 *     tags: [Gallery]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Gallery item deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Gallery item not found
 */

const router = Router();

// Public routes
router.route('/')
  .get(getGalleries);

router.route('/categories')
  .get(getGalleryCategories);

router.route('/:id')
  .get(getGalleryById);

// Admin routes (protected)
router.route('/')
  .post(requireAuth, requireRole('admin', 'super_admin'), createGallery);

router.route('/:id')
  .patch(requireAuth, requireRole('admin', 'super_admin'), updateGallery)
  .delete(requireAuth, requireRole('admin', 'super_admin'), deleteGallery);

export default router;