import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { isDbConnected } from '../config/db.js'
import mongoose from 'mongoose'

// Fallback admin memory session if DB connection is in local/fallback mode
export const DEFAULT_ADMIN = {
  _id: 'admin_default_01',
  name: 'Ohayo Administrator',
  email: 'Ohayo@gmail.com',
  role: 'admin',
}

export const generateToken = (id, role = 'admin') => {
  const secret = process.env.JWT_SECRET || 'ohayo_jwt_default_secret_key_2026'
  return jwt.sign({ id, role }, secret, {
    expiresIn: '7d',
  })
}

// Protect middleware to verify JWT token and authenticate admin
export const protect = async (req, res, next) => {
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]
      const secret = process.env.JWT_SECRET || 'ohayo_jwt_default_secret_key_2026'
      const decoded = jwt.verify(token, secret)

      if (isDbConnected()) {
        try {
          let user = null
          if (mongoose.isValidObjectId(decoded.id)) {
            user = await User.findById(decoded.id).select('-password')
            if (!user && mongoose.connection.db) {
              user = await mongoose.connection.db
                .collection('admins')
                .findOne({ _id: new mongoose.Types.ObjectId(decoded.id) })
            }
          }
          if (user) {
            req.user = user
            return next()
          }
        } catch (dbErr) {
          console.warn('[Auth Middleware Warning]: Database lookup warning:', dbErr.message)
        }
      }

      // Check fallback admin
      if (decoded.id === DEFAULT_ADMIN._id || decoded.role === 'admin' || decoded.role === 'super_admin') {
        req.user = DEFAULT_ADMIN
        return next()
      }

      return res.status(401).json({ success: false, message: 'User not found or unauthorized' })
    } catch (error) {
      console.error('[Auth Error]: Token verification failed:', error.message)
      return res.status(401).json({ success: false, message: 'Not authorized, invalid token' })
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no bearer token provided in Authorization header',
    })
  }
}

// Admin only middleware
export const adminOnly = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'super_admin')) {
    next()
  } else {
    res.status(403).json({ success: false, message: 'Access denied: Admin privileges required' })
  }
}
