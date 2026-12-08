// Type definitions for API responses

export interface Service {
  _id: string;
  title: string;
  slug: string;
  description: string;
  body: string;
  icon?: string;
  process?: ProcessStep[];
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
  createdAt: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  body: string;
  type: 'featured' | 'side' | 'card';
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItem {
  _id: string;
  title: string;
  category: string;
  image: string;
  description?: string;
  createdAt: string;
}

export interface GalleryCategory {
  _id: string;
  name: string;
  count?: number;
}

export interface Course {
  _id: string;
  level: string;
  name: string;
  body: string;
  duration: string;
  accent: string;
  surface: string;
  border: string;
  createdAt: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}

export interface PaginatedResponse<T> {
  blogs: T[];
  total?: number;
  page?: number;
  limit?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}