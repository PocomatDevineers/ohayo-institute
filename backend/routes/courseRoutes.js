import express from 'express'
import { getCourses, getCourseByLevel } from '../controllers/courseController.js'

const router = express.Router()

router.route('/')
  .get(getCourses)

router.route('/:level')
  .get(getCourseByLevel)

export default router
