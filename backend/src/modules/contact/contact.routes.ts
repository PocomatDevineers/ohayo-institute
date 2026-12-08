import { Router } from 'express';
import { createContact, getContacts, deleteContact } from './contact.controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.middleware.js';

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit a contact form inquiry
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContactInput'
 *     responses:
 *       201:
 *         description: Contact submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContactResponse'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   get:
 *     summary: Get all contact inquiries
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of contact inquiries
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContactListResponse'
 *       401:
 *         description: Unauthorized
 *
 * /api/contact/{id}:
 *   delete:
 *     summary: Delete a contact inquiry
 *     tags: [Contact]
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
 *         description: Contact deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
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