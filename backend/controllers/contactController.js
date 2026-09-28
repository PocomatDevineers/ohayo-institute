import Contact from '../models/Contact.js'
import { isDbConnected } from '../config/db.js'

// In-memory store fallback when MongoDB is not connected
const fallbackContacts = []

// @desc    Submit a new contact inquiry
// @route   POST /api/contact
// @access  Public
export const createContact = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, topic, message } = req.body

    if (!firstName || !lastName || !email || !topic || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: firstName, lastName, email, topic, message',
      })
    }

    const contactData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: (phone || '').trim(),
      topic: topic.trim(),
      message: message.trim(),
      status: 'new',
      createdAt: new Date(),
    }

    if (isDbConnected()) {
      const newContact = await Contact.create(contactData)
      return res.status(201).json({
        success: true,
        message: `Thank you, ${firstName}! Your message has been received. Our team will contact you shortly.`,
        data: newContact,
      })
    } else {
      // Graceful in-memory fallback
      const inMemoryContact = { _id: Date.now().toString(), ...contactData }
      fallbackContacts.unshift(inMemoryContact)
      console.log('[Contact Submission (In-Memory)]:', inMemoryContact)

      return res.status(201).json({
        success: true,
        message: `Thank you, ${firstName}! Your message has been received. Our team will contact you shortly.`,
        data: inMemoryContact,
      })
    }
  } catch (error) {
    next(error)
  }
}

// @desc    Get all contact inquiries
// @route   GET /api/contact
// @access  Public / Admin
export const getContacts = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const contacts = await Contact.find().sort({ createdAt: -1 })
      return res.json({ success: true, count: contacts.length, data: contacts })
    } else {
      return res.json({ success: true, count: fallbackContacts.length, data: fallbackContacts })
    }
  } catch (error) {
    next(error)
  }
}
