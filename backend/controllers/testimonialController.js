import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import mongoose from 'mongoose'
import Testimonial from '../models/Testimonial.js'
import { isDbConnected } from '../config/db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataFilePath = path.join(__dirname, '..', 'data', 'testimonials.json')

function loadLocalTestimonials() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const content = fs.readFileSync(dataFilePath, 'utf-8')
      return JSON.parse(content)
    }
    return []
  } catch (err) {
    console.warn('[Testimonials Warning]: Could not read local testimonials file:', err.message)
    return []
  }
}

function saveLocalTestimonials(items) {
  try {
    if (!fs.existsSync(path.dirname(dataFilePath))) {
      fs.mkdirSync(path.dirname(dataFilePath), { recursive: true })
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(items, null, 2))
  } catch (err) {
    console.warn('[Testimonials Warning]: Could not save local testimonials file:', err.message)
  }
}

function normalizeRating(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return 5
  return Math.min(5, Math.max(1, Math.round(num)))
}

// @desc    Get all student feedbacks / testimonials
// @route   GET /api/testimonials
// @access  Public
export const getTestimonials = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const items = await Testimonial.find().sort({ order: 1, createdAt: -1 })
      return res.json({ success: true, count: items.length, data: items })
    }

    const local = loadLocalTestimonials()
    local.sort((a, b) => (a.order || 0) - (b.order || 0))
    return res.json({ success: true, count: local.length, data: local })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single student feedback by ID
// @route   GET /api/testimonials/:id
// @access  Public
export const getTestimonialById = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(id)) {
      const item = await Testimonial.findById(id)
      if (item) {
        return res.json({ success: true, data: item })
      }
    }

    const local = loadLocalTestimonials()
    const found = local.find((item) => item._id === id || String(item.id) === id)
    if (!found) {
      return res.status(404).json({ success: false, message: 'Student feedback not found' })
    }

    return res.json({ success: true, data: found })
  } catch (error) {
    next(error)
  }
}

// @desc    Create a new student feedback
// @route   POST /api/testimonials
// @access  Private (Admin only)
export const createTestimonial = async (req, res, next) => {
  try {
    const { name, avatar, quote, rating, order } = req.body

    if (!name || !name.trim() || !quote || !quote.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Student name and feedback quote are required',
      })
    }

    const itemData = {
      name: name.trim(),
      avatar: avatar ? String(avatar).trim() : '',
      quote: quote.trim(),
      rating: normalizeRating(rating),
      order: order !== undefined ? Number(order) || 0 : 0,
    }

    let savedItem
    if (isDbConnected()) {
      savedItem = await Testimonial.create(itemData)
    } else {
      const local = loadLocalTestimonials()
      savedItem = {
        _id: 'test_' + Date.now(),
        ...itemData,
        createdAt: new Date().toISOString(),
      }
      local.push(savedItem)
      saveLocalTestimonials(local)
    }

    return res.status(201).json({
      success: true,
      message: 'Student feedback added successfully',
      data: savedItem,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update a student feedback
// @route   PUT /api/testimonials/:id
// @access  Private (Admin only)
export const updateTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params
    const { name, avatar, quote, rating, order } = req.body

    const updateFields = {}
    if (name !== undefined) {
      if (!String(name).trim()) {
        return res.status(400).json({ success: false, message: 'Student name cannot be empty' })
      }
      updateFields.name = String(name).trim()
    }
    if (avatar !== undefined) updateFields.avatar = String(avatar).trim()
    if (quote !== undefined) {
      if (!String(quote).trim()) {
        return res.status(400).json({ success: false, message: 'Feedback quote cannot be empty' })
      }
      updateFields.quote = String(quote).trim()
    }
    if (rating !== undefined) updateFields.rating = normalizeRating(rating)
    if (order !== undefined) updateFields.order = Number(order) || 0

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(id)) {
      const updated = await Testimonial.findByIdAndUpdate(id, updateFields, {
        new: true,
        runValidators: true,
      })
      if (updated) {
        return res.json({
          success: true,
          message: 'Student feedback updated successfully',
          data: updated,
        })
      }
    }

    const local = loadLocalTestimonials()
    const index = local.findIndex((item) => item._id === id || String(item.id) === id)
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Student feedback not found' })
    }

    local[index] = {
      ...local[index],
      ...updateFields,
      updatedAt: new Date().toISOString(),
    }
    saveLocalTestimonials(local)

    return res.json({
      success: true,
      message: 'Student feedback updated successfully',
      data: local[index],
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete a student feedback
// @route   DELETE /api/testimonials/:id
// @access  Private (Admin only)
export const deleteTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(id)) {
      const deleted = await Testimonial.findByIdAndDelete(id)
      if (deleted) {
        return res.json({ success: true, message: 'Student feedback removed successfully' })
      }
    }

    const local = loadLocalTestimonials()
    const filtered = local.filter((item) => item._id !== id && String(item.id) !== id)

    if (filtered.length === local.length) {
      return res.status(404).json({ success: false, message: 'Student feedback not found' })
    }

    saveLocalTestimonials(filtered)
    return res.json({ success: true, message: 'Student feedback removed successfully' })
  } catch (error) {
    next(error)
  }
}
