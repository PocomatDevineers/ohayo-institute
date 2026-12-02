import Blog from '../models/Blog.js'
import { isDbConnected } from '../config/db.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const blogDataFilePath = path.join(__dirname, '..', 'data', 'blogs.json')

function loadLocalBlogs() {
  try {
    if (fs.existsSync(blogDataFilePath)) {
      const content = fs.readFileSync(blogDataFilePath, 'utf-8')
      return JSON.parse(content)
    }
    return []
  } catch (err) {
    console.warn('[Blog Warning]: Could not read local blogs file:', err.message)
    return []
  }
}

function saveLocalBlogs(items) {
  try {
    if (!fs.existsSync(path.dirname(blogDataFilePath))) {
      fs.mkdirSync(path.dirname(blogDataFilePath), { recursive: true })
    }
    fs.writeFileSync(blogDataFilePath, JSON.stringify(items, null, 2))
  } catch (err) {
    console.warn('[Blog Warning]: Could not save local blogs file:', err.message)
  }
}

// @desc    Get all blogs, optionally filtered by type (featured, side, card)
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res, next) => {
  try {
    const { type } = req.query
    const filter = type ? { type } : {}

    if (isDbConnected()) {
      const blogs = await Blog.find(filter).sort({ order: 1, createdAt: -1 })
      return res.json({ success: true, count: blogs.length, data: blogs })
    }

    const local = loadLocalBlogs()
    const filtered = type ? local.filter((b) => b.type === type) : local
    filtered.sort((a, b) => (a.order || 0) - (b.order || 0))
    return res.json({ success: true, count: filtered.length, data: filtered })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single blog by ID
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params
    if (isDbConnected()) {
      const blog = await Blog.findById(id)
      if (blog) {
        return res.json({ success: true, data: blog })
      }
    }

    const local = loadLocalBlogs()
    const found = local.find((b) => b._id === id || String(b.id) === id)
    if (!found) {
      return res.status(404).json({ success: false, message: 'Blog post not found' })
    }

    return res.json({ success: true, data: found })
  } catch (error) {
    next(error)
  }
}

// @desc    Create a new blog post
// @route   POST /api/blogs
// @access  Private (Admin only)
export const createBlog = async (req, res, next) => {
  try {
    const { title, body, type, date, image, order } = req.body

    if (!title) {
      return res.status(400).json({ success: false, message: 'Blog title is required' })
    }

    const blogData = {
      title,
      body: body || '',
      type: type || 'card',
      date: date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      image: image || '',
      order: order !== undefined ? Number(order) : 0,
    }

    let savedBlog
    if (isDbConnected()) {
      savedBlog = await Blog.create(blogData)
    } else {
      const local = loadLocalBlogs()
      savedBlog = {
        _id: 'blog_' + Date.now(),
        ...blogData,
        createdAt: new Date().toISOString(),
      }
      local.push(savedBlog)
      saveLocalBlogs(local)
    }

    return res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: savedBlog,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update a blog post
// @route   PUT /api/blogs/:id
// @access  Private (Admin only)
export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, body, type, date, image, order } = req.body

    const updateFields = {}
    if (title !== undefined) updateFields.title = title
    if (body !== undefined) updateFields.body = body
    if (type !== undefined) updateFields.type = type
    if (date !== undefined) updateFields.date = date
    if (image !== undefined) updateFields.image = image
    if (order !== undefined) updateFields.order = Number(order)

    if (isDbConnected()) {
      const updated = await Blog.findByIdAndUpdate(id, updateFields, {
        new: true,
        runValidators: true,
      })
      if (updated) {
        return res.json({
          success: true,
          message: 'Blog post updated successfully',
          data: updated,
        })
      }
    }

    const local = loadLocalBlogs()
    const index = local.findIndex((b) => b._id === id || String(b.id) === id)
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Blog post not found' })
    }

    local[index] = { ...local[index], ...updateFields, updatedAt: new Date().toISOString() }
    saveLocalBlogs(local)

    return res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: local[index],
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:id
// @access  Private (Admin only)
export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected()) {
      const deleted = await Blog.findByIdAndDelete(id)
      if (deleted) {
        return res.json({ success: true, message: 'Blog post deleted successfully' })
      }
    }

    const local = loadLocalBlogs()
    const filtered = local.filter((b) => b._id !== id && String(b.id) !== id)

    if (filtered.length === local.length) {
      return res.status(404).json({ success: false, message: 'Blog post not found' })
    }

    saveLocalBlogs(filtered)
    return res.json({ success: true, message: 'Blog post deleted successfully' })
  } catch (error) {
    next(error)
  }
}
