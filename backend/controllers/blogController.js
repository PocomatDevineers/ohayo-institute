import Blog from '../models/Blog.js'
import { isDbConnected } from '../config/db.js'
import { blogsData } from '../seed/seedData.js'

// @desc    Get all blogs, optionally filtered by type (featured, side, card)
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res, next) => {
  try {
    const { type } = req.query
    const filter = type ? { type } : {}

    if (isDbConnected()) {
      const blogs = await Blog.find(filter).sort({ order: 1 })
      if (blogs && blogs.length > 0) {
        return res.json({ success: true, count: blogs.length, data: blogs })
      }
    }

    const filtered = type ? blogsData.filter((b) => b.type === type) : blogsData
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

    const fallback = blogsData.find((b, i) => b._id === id || String(i + 1) === id)
    if (!fallback) {
      return res.status(404).json({ success: false, message: 'Blog post not found' })
    }

    return res.json({ success: true, data: fallback })
  } catch (error) {
    next(error)
  }
}
