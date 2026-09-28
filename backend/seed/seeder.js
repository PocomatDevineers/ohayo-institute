import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Service from '../models/Service.js'
import Course from '../models/Course.js'
import Blog from '../models/Blog.js'
import Testimonial from '../models/Testimonial.js'
import Contact from '../models/Contact.js'
import { servicesData, coursesData, blogsData, testimonialsData } from './seedData.js'

dotenv.config()

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ohayo_institute'

const importData = async () => {
  try {
    await mongoose.connect(mongoUri)
    console.log('[Seeder] Connected to MongoDB...')

    await Service.deleteMany()
    await Course.deleteMany()
    await Blog.deleteMany()
    await Testimonial.deleteMany()
    console.log('[Seeder] Cleared previous data...')

    await Service.insertMany(servicesData)
    await Course.insertMany(coursesData)
    await Blog.insertMany(blogsData)
    await Testimonial.insertMany(testimonialsData)

    console.log('[Seeder] Initial data successfully seeded!')
    process.exit(0)
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`)
    process.exit(1)
  }
}

const destroyData = async () => {
  try {
    await mongoose.connect(mongoUri)
    console.log('[Seeder] Connected to MongoDB...')

    await Service.deleteMany()
    await Course.deleteMany()
    await Blog.deleteMany()
    await Testimonial.deleteMany()
    await Contact.deleteMany()

    console.log('[Seeder] All database collections cleared!')
    process.exit(0)
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`)
    process.exit(1)
  }
}

if (process.argv[2] === '-d') {
  destroyData()
} else {
  importData()
}
