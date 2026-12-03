import mongoose from 'mongoose'
import Contact from '../models/Contact.js'
import { isDbConnected } from '../config/db.js'
import { sendContactEmail } from '../utils/sendEmail.js'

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
        message: 'Please provide all required fields: firstName, lastName, email, phone, topic, message',
      })
    }

    const cleanPhone = String(phone || '').replace(/[\s-]/g, '').trim()
    if (!/^\d{10}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Phone number must be exactly 10 digits',
      })
    }

    const contactData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: cleanPhone,
      topic: topic.trim(),
      message: message.trim(),
      status: 'new',
      createdAt: new Date(),
    }

    // 1. Save to database or in-memory store
    let savedContact
    if (isDbConnected()) {
      savedContact = await Contact.create(contactData)
    } else {
      savedContact = { _id: Date.now().toString(), ...contactData }
      fallbackContacts.unshift(savedContact)
    }

    // 2. Send email notification to your Gmail in the background
    sendContactEmail(contactData).catch((err) => {
      console.error('[Email Notification Error]:', err.message)
    })

    return res.status(201).json({
      success: true,
      message: `Thank you, ${firstName}! Your message has been received. Our team will contact you shortly.`,
      data: savedContact,
    })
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

// @desc    Delete a contact inquiry
// @route   DELETE /api/contact/:id
// @access  Private (Admin only)
export const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(id)) {
      const deleted = await Contact.findByIdAndDelete(id)
      if (deleted) {
        return res.json({ success: true, message: 'Student inquiry removed successfully' })
      }
    }

    const index = fallbackContacts.findIndex((item) => String(item._id) === id)
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Student inquiry not found' })
    }

    fallbackContacts.splice(index, 1)
    return res.json({ success: true, message: 'Student inquiry removed successfully' })
  } catch (error) {
    next(error)
  }
}
