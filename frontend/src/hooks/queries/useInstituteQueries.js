
import { useQuery, useMutation } from '@tanstack/react-query';

import {
  servicesApi,
  testimonialsApi,
  blogsApi,
  galleryApi,
  coursesApi,
  contactApi,
} from '../../api/api';

// --------------------------------------------------
// Query Keys Factory
// --------------------------------------------------

export const queryKeys = {
  services: ['services'],

  serviceDetail: (slug) => ['services', slug],

  testimonials: ['testimonials'],

  blogs: (type = '') => ['blogs', type],

  blogDetail: (id) => ['blogs', 'detail', id],

  gallery: (category = '') => ['gallery', category],

  galleryCategories: ['gallery', 'categories'],

  courses: ['courses'],
};

// --------------------------------------------------
// API Response Helpers
// --------------------------------------------------

/**
 * Extracts an array from common API response formats.
 *
 * Supported:
 * - Response is an array
 * - Response is { data: [] }
 * - Response is { blogs: [] }
 * - Response is { services: [] }
 * - Response is { testimonials: [] }
 * - Response is { categories: [] }
 */
function extractArray(response, keys = []) {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  for (const key of keys) {
    if (Array.isArray(response?.[key])) {
      return response[key];
    }
  }

  return [];
}

// --------------------------------------------------
// Services Hooks
// --------------------------------------------------

export function useServices() {
  return useQuery({
    queryKey: queryKeys.services,

    queryFn: async () => {
      const res = await servicesApi.getAll();

      return extractArray(res?.data, ['services']);
    },
  });
}

export function useService(slug) {
  return useQuery({
    queryKey: queryKeys.serviceDetail(slug),

    queryFn: async () => {
      const res = await servicesApi.getBySlug(slug);

      return res?.data?.data ?? res?.data ?? null;
    },

    enabled: Boolean(slug),
  });
}

// --------------------------------------------------
// Testimonials Hooks
// --------------------------------------------------

export function useTestimonials() {
  return useQuery({
    queryKey: queryKeys.testimonials,

    queryFn: async () => {
      const res = await testimonialsApi.getAll();

      return extractArray(res?.data, ['testimonials']);
    },
  });
}

// --------------------------------------------------
// Blogs Hooks
// --------------------------------------------------

export function useBlogs(type = '') {
  return useQuery({
    queryKey: queryKeys.blogs(type),

    queryFn: async () => {
      const params = type ? { type } : {};

      const res = await blogsApi.getAll(params);

      console.log(res.data);
      return extractArray(res?.data, ['blogs']);
    },
  });
}

export function useBlogDetail(id) {
  return useQuery({
    queryKey: queryKeys.blogDetail(id),

    queryFn: async () => {
      const res = await blogsApi.getById(id);

      return res?.data?.data ?? res?.data ?? null;
    },

    enabled: Boolean(id),
  });
}

// --------------------------------------------------
// Gallery Hooks
// --------------------------------------------------

export function useGallery(category = '') {
  return useQuery({
    queryKey: queryKeys.gallery(category),

    queryFn: async () => {
      const params = category ? { category } : {};

      const res = await galleryApi.getAll(params);

      return extractArray(res?.data);
    },
  });
}

export function useGalleryCategories() {
  return useQuery({
    queryKey: queryKeys.galleryCategories,

    queryFn: async () => {
      const res = await galleryApi.getCategories();

      return extractArray(res?.data, ['categories']);
    },
  });
}

// --------------------------------------------------
// Courses Hooks
// --------------------------------------------------

const fallbackCourses = [
  {
    _id: 'n5',
    level: 'N5',
    name: 'Beginner',
    body: 'Hiragana, katakana, basic vocabulary and survival Japanese for daily life.',
    duration: '3 months',
    accent: '#22c55e',
    surface: '#f0fdf4',
    border: '#cae9d5',
  },
  {
    _id: 'n4',
    level: 'N4',
    name: 'Elementary',
    body: 'Grammar structures, 300 kanji, reading and listening comprehension.',
    duration: '4 months',
    accent: '#3b82f6',
    surface: '#eff6ff',
    border: '#d8e6fd',
  },
  {
    _id: 'n3',
    level: 'N3',
    name: 'Intermediate',
    body: 'Complex grammar, 650 kanji, business vocabulary and writing.',
    duration: '5 months',
    accent: '#ef4444',
    surface: '#fef2f2',
    border: '#fcdada',
  },
];



export function useCourses() {
  return useQuery({
    queryKey: queryKeys.courses,

    queryFn: async () => {
      try {
        const res = await coursesApi.getAll();

        const courses = extractArray(res?.data, ['courses']);

        const list = courses.length > 0
          ? courses
          : fallbackCourses;

        return list.filter((course) =>
          ['N5', 'N4', 'N3'].includes(course.level)
        );
      } catch {
        return fallbackCourses;
      }
    },
  });
}

// --------------------------------------------------
// Contact Mutation Hook
// --------------------------------------------------

export function useSubmitContact() {
  return useMutation({
    mutationFn: async (formData) => {
      const res = await contactApi.submit(formData);
      console.log(res);
      return res?.data;
    },
  });
}
