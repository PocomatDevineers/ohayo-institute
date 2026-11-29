import mongoose, { Schema, Document } from 'mongoose';
import type { ContactDocument } from './contact.types.js';


const contactSchema = new Schema<ContactDocument>(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      maxlength: [50, 'First name must be at most 50 characters'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      maxlength: [50, 'Last name must be at most 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: [100, 'Email must be at most 100 characters'],
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: [20, 'Phone number must be at most 20 characters'],
    },
    topic: {
      type: String,
      required: [true, 'Topic of inquiry is required'],
      trim: true,
      maxlength: [100, 'Topic must be at most 100 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message content is required'],
      trim: true,
      maxlength: [2000, 'Message must be at most 2000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'in_review', 'contacted'],
      default: 'new',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Indexes for performance
contactSchema.index({ email: 1 });
contactSchema.index({ status: 1 });
contactSchema.index({ createdAt: -1 });
contactSchema.index({ email: 1, createdAt: -1 }); // For duplicate detection

// Check if model already exists (for hot reloading in development)
const Contact = mongoose.models.Contact || mongoose.model<ContactDocument>('Contact', contactSchema);

export { Contact, ContactDocument };
export default Contact;