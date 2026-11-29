import mongoose, { Schema, Document } from 'mongoose';
import { CourseDocument } from './course.types.js';

const courseSchema = new Schema<CourseDocument>(
  {
    level: {
      type: String,
      required: [true, 'Course level (e.g. N5) is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: [true, 'Course name is required'],
      trim: true,
    },
    body: {
      type: String,
      required: [true, 'Course description is required'],
    },
    duration: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: false,
      default: '',
    },
    accent: {
      type: String,
      default: '#22c55e',
    },
    surface: {
      type: String,
      default: '#f0fdf4',
    },
    border: {
      type: String,
      default: '#cae9d5',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

courseSchema.index({ level: 1 }, { unique: true });
courseSchema.index({ order: 1 });

const Course = mongoose.models.Course || mongoose.model<CourseDocument>('Course', courseSchema);

export default Course;