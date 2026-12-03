import express from 'express'
import { createContact, getContacts, deleteContact } from '../controllers/contactController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/')
  .post(createContact)
  .get(getContacts)

router.route('/:id')
  .delete(protect, adminOnly, deleteContact)

export default router
