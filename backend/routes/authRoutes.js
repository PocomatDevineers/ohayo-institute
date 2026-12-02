import express from 'express'
import {
  loginAdmin,
  getAdminProfile,
  registerUser,
} from '../controllers/authController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/login', loginAdmin)
router.get('/me', protect, getAdminProfile)
router.post('/register', protect, adminOnly, registerUser)

export default router
