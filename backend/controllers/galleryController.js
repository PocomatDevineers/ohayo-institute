import Gallery from '../models/Gallery.js'
import { isDbConnected } from '../config/db.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataFilePath = path.join(__dirname, '..', 'data', 'gallery.json')

function loadLocalGallery() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const content = fs.readFileSync(dataFilePath, 'utf-8')
      return JSON.parse(content)
    }
    return []
  } catch (err) {
    console.warn('[Gallery Warning]: Could not read local gallery data file:', err.message)
    return []
  }
}

function saveLocalGallery(items) {
  try {
    if (!fs.existsSync(path.dirname(dataFilePath))) {
      fs.mkdirSync(path.dirname(dataFilePath), { recursive: true })
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(items, null, 2))
  } catch (err) {
    console.warn('[Gallery Warning]: Could not save local gallery data file:', err.message)
  }
}

// @desc    Get all gallery photos (supports category filter)
// @route   GET /api/gallery
// @access  Public
export const getGallery = async (req, res, next) => {
  try {
    const { category, featured } = req.query
    const filter = {}
    if (category) filter.category = category
    if (featured === 'true') filter.isFeatured = true

    if (isDbConnected()) {
      const items = await Gallery.find(filter).sort({ order: 1, createdAt: -1 })
      return res.json({ success: true, count: items.length, data: items })
    }

    // Local fallback
    let items = loadLocalGallery()
    if (category) {
      items = items.filter((item) => item.category?.toLowerCase() === category.toLowerCase())
    }
    if (featured === 'true') {
      items = items.filter((item) => item.isFeatured)
    }
    items.sort((a, b) => (a.order || 0) - (b.order || 0))

    return res.json({ success: true, count: items.length, data: items })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single gallery photo by ID
// @route   GET /api/gallery/:id
// @access  Public
export const getGalleryById = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected()) {
      const item = await Gallery.findById(id)
      if (item) {
        return res.json({ success: true, data: item })
      }
    }

    const items = loadLocalGallery()
    const found = items.find((i) => i._id === id || String(i.id) === id)
    if (!found) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' })
    }

    return res.json({ success: true, data: found })
  } catch (error) {
    next(error)
  }
}

// @desc    Create new gallery photo
// @route   POST /api/gallery
// @access  Private (Admin only)
export const createGalleryItem = async (req, res, next) => {
  try {
    const { title, imageUrl, category, caption, order, isFeatured } = req.body

    if (!imageUrl) {
      return res.status(400).json({ success: false, message: 'Image URL or path is required' })
    }

    const itemData = {
      title: title || 'Ohayo Educational Institute',
      imageUrl,
      category: category || 'General',
      caption: caption || '',
      order: order !== undefined ? Number(order) : 0,
      isFeatured: Boolean(isFeatured),
    }

    let savedItem
    if (isDbConnected()) {
      savedItem = await Gallery.create(itemData)
    } else {
      const items = loadLocalGallery()
      savedItem = {
        _id: 'gal_' + Date.now(),
        ...itemData,
        createdAt: new Date().toISOString(),
      }
      items.push(savedItem)
      saveLocalGallery(items)
    }

    return res.status(201).json({
      success: true,
      message: 'Gallery photo added successfully',
      data: savedItem,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update gallery photo
// @route   PUT /api/gallery/:id
// @access  Private (Admin only)
export const updateGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, imageUrl, category, caption, order, isFeatured } = req.body

    const updateFields = {}
    if (title !== undefined) updateFields.title = title
    if (imageUrl !== undefined) updateFields.imageUrl = imageUrl
    if (category !== undefined) updateFields.category = category
    if (caption !== undefined) updateFields.caption = caption
    if (order !== undefined) updateFields.order = Number(order)
    if (isFeatured !== undefined) updateFields.isFeatured = Boolean(isFeatured)

    if (isDbConnected()) {
      const updated = await Gallery.findByIdAndUpdate(id, updateFields, {
        new: true,
        runValidators: true,
      })
      if (updated) {
        return res.json({
          success: true,
          message: 'Gallery photo updated successfully',
          data: updated,
        })
      }
    }

    const items = loadLocalGallery()
    const index = items.findIndex((i) => i._id === id || String(i.id) === id)
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' })
    }

    items[index] = { ...items[index], ...updateFields, updatedAt: new Date().toISOString() }
    saveLocalGallery(items)

    return res.json({
      success: true,
      message: 'Gallery photo updated successfully',
      data: items[index],
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete gallery photo
// @route   DELETE /api/gallery/:id
// @access  Private (Admin only)
export const deleteGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected()) {
      const deleted = await Gallery.findByIdAndDelete(id)
      if (deleted) {
        return res.json({ success: true, message: 'Gallery photo removed successfully' })
      }
    }

    const items = loadLocalGallery()
    const filtered = items.filter((i) => i._id !== id && String(i.id) !== id)

    if (filtered.length === items.length) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' })
    }

    saveLocalGallery(filtered)
    return res.json({ success: true, message: 'Gallery photo removed successfully' })
  } catch (error) {
    next(error)
  }
}
