import Service from '../models/Service.js'
import { isDbConnected } from '../config/db.js'
import { servicesData } from '../seed/seedData.js'

// @desc    Get all services
// @route   GET /api/services
// @access  Public
export const getServices = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const services = await Service.find().sort({ order: 1 })
      if (services && services.length > 0) {
        return res.json({ success: true, count: services.length, data: services })
      }
    }
    // Fallback to seeded data if database is empty or offline
    return res.json({ success: true, count: servicesData.length, data: servicesData })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single service by slug
// @route   GET /api/services/:slug
// @access  Public
export const getServiceBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params

    if (isDbConnected()) {
      const service = await Service.findOne({ slug })
      if (service) {
        return res.json({ success: true, data: service })
      }
    }

    const fallback = servicesData.find((s) => s.slug === slug)
    if (!fallback) {
      return res.status(404).json({ success: false, message: `Service with slug '${slug}' not found` })
    }

    return res.json({ success: true, data: fallback })
  } catch (error) {
    next(error)
  }
}
