import Course from '../models/Course.js'
import { isDbConnected } from '../config/db.js'
import { coursesData } from '../seed/seedData.js'

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const courses = await Course.find().sort({ order: 1 })
      if (courses && courses.length > 0) {
        return res.json({ success: true, count: courses.length, data: courses })
      }
    }
    return res.json({ success: true, count: coursesData.length, data: coursesData })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single course by level
// @route   GET /api/courses/:level
// @access  Public
export const getCourseByLevel = async (req, res, next) => {
  try {
    const level = req.params.level.toUpperCase()
    if (isDbConnected()) {
      const course = await Course.findOne({ level })
      if (course) {
        return res.json({ success: true, data: course })
      }
    }

    const fallback = coursesData.find((c) => c.level.toUpperCase() === level)
    if (!fallback) {
      return res.status(404).json({ success: false, message: `Course level '${level}' not found` })
    }

    return res.json({ success: true, data: fallback })
  } catch (error) {
    next(error)
  }
}
