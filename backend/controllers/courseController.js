import Course from '../models/Course.js'
import { isDbConnected } from '../config/db.js'

// Official Ohayo Educational Institute JLPT Courses
export const defaultCourses = [
  {
    level: 'N5',
    name: 'Beginner Japanese',
    body: 'Master Hiragana, Katakana, basic Kanji (~100), and fundamental sentence structures for daily survival.',
    accent: '#22c55e',
    surface: '#f0fdf4',
    border: '#cae9d5',
    duration: '3 Months (120 Hours)',
    order: 1,
  },
  {
    level: 'N4',
    name: 'Elementary Japanese',
    body: 'Expand to 300 Kanji, 1,500 vocabulary words, and conversational fluency for basic workplace and daily interactions.',
    accent: '#2da8d2',
    surface: '#f0f9ff',
    border: '#bae6fd',
    duration: '3.5 Months (140 Hours)',
    order: 2,
  },
  {
    level: 'N3',
    name: 'Intermediate Japanese',
    body: 'Bridge basic and advanced skills. Comprehend newspaper headlines, everyday scenarios, and spoken Japanese at natural speed.',
    accent: '#818cf8',
    surface: '#f5f3ff',
    border: '#ddd6fe',
    duration: '4 Months (160 Hours)',
    order: 3,
  },
  {
    level: 'N2',
    name: 'Pre-Advanced Japanese',
    body: 'Required for university admission and corporate employment in Japan. Master complex articles, news, and business dialogues.',
    accent: '#f59e0b',
    surface: '#fffbeb',
    border: '#fde68a',
    duration: '5 Months (200 Hours)',
    order: 4,
  },
  {
    level: 'N1',
    name: 'Advanced Japanese Mastery',
    body: 'Highest level of Japanese certification. Fluently comprehend abstract discussions, academic papers, and professional debates.',
    accent: '#d4214a',
    surface: '#fdf2f4',
    border: '#fecdd3',
    duration: '6 Months (240 Hours)',
    order: 5,
  },
]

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
    return res.json({ success: true, count: defaultCourses.length, data: defaultCourses })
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

    const found = defaultCourses.find((c) => c.level.toUpperCase() === level)
    if (!found) {
      return res.status(404).json({ success: false, message: `Course level '${level}' not found` })
    }

    return res.json({ success: true, data: found })
  } catch (error) {
    next(error)
  }
}
