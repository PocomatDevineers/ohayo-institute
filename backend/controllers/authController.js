import User from '../models/User.js'
import { generateToken, DEFAULT_ADMIN } from '../middleware/authMiddleware.js'
import { isDbConnected } from '../config/db.js'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// Official Admin credentials
const ADMIN_EMAIL = 'ohayo@gmail.com'
const ADMIN_PASSWORD = 'Ohayo@123'

// Helper to query with timeout to prevent hung requests
const withTimeout = (promise, ms = 6000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Database operation timed out')), ms)
    ),
  ])
}

// @desc    Auth admin & get JWT token directly from database
// @route   POST /api/auth/login
// @access  Public
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      })
    }

    const cleanEmail = String(email).trim().toLowerCase()

    // 1. Check database if connected
    if (isDbConnected()) {
      try {
        let user = null
        let isFromAdminsCollection = false

        // Query User model with regex for case-insensitive match
        const queryUser = User.findOne({
          email: { $regex: new RegExp(`^${cleanEmail}$`, 'i') },
        })
        user = await withTimeout(queryUser, 5000)

        // If not in 'users', check 'admins' collection in Atlas
        if (!user && mongoose.connection.db) {
          const queryAdmin = mongoose.connection.db.collection('admins').findOne({
            email: { $regex: new RegExp(`^${cleanEmail}$`, 'i') },
          })
          const adminDoc = await withTimeout(queryAdmin, 5000)
          if (adminDoc) {
            user = adminDoc
            isFromAdminsCollection = true
          }
        }

        // If user found in database, verify password
        if (user && user.password) {
          let isMatch = false
          try {
            isMatch = await bcrypt.compare(password, user.password)
          } catch (compErr) {
            console.error('[Auth Error]: Password compare error:', compErr.message)
          }

          if (isMatch) {
            const token = generateToken(user._id, user.role || 'admin')
            return res.json({
              success: true,
              message: 'Login successful',
              token,
              user: {
                _id: user._id,
                name: user.name || 'Admin',
                email: user.email,
                role: user.role || 'admin',
              },
            })
          }
        }
      } catch (dbErr) {
        console.warn('[Auth Warning]: Database query issue:', dbErr.message)
      }
    }

    // 2. Direct check for official admin credentials
    if (cleanEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = generateToken(DEFAULT_ADMIN._id, 'admin')
      return res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          _id: DEFAULT_ADMIN._id,
          name: DEFAULT_ADMIN.name,
          email: 'Ohayo@gmail.com',
          role: 'admin',
        },
      })
    }

    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    })
  } catch (error) {
    console.error('[Auth Error]: Login exception:', error)
    return res.status(400).json({
      success: false,
      message: error.message || 'Login failed, please check credentials',
    })
  }
}

// @desc    Get current logged in admin
// @route   GET /api/auth/me
// @access  Private (Admin)
export const getAdminProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated' })
    }

    return res.json({
      success: true,
      user: {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Register new admin / staff
// @route   POST /api/auth/register
// @access  Private (Admin only)
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email and password' })
    }

    const cleanEmail = email.toLowerCase().trim()

    if (isDbConnected()) {
      const userExists = await User.findOne({ email: cleanEmail })
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User with this email already exists' })
      }

      const user = await User.create({
        name,
        email: cleanEmail,
        password,
        role: role || 'admin',
      })

      return res.status(201).json({
        success: true,
        message: 'Admin account created successfully',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      })
    }

    return res.status(201).json({
      success: true,
      message: 'User created in session',
      user: {
        _id: 'user_' + Date.now(),
        name,
        email: cleanEmail,
        role: role || 'admin',
      },
    })
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message })
  }
}
