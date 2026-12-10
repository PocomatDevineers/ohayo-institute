
import axios from 'axios';

// --------------------------------------------------
// Axios Client
// --------------------------------------------------

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

// Separate client for refresh requests.
// Prevents refresh requests from entering the same interceptor.
const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

// --------------------------------------------------
// Axios Response Interceptor
// Handles expired access tokens and rate limits.
// --------------------------------------------------

let refreshPromise = null;

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (!originalRequest || !error.response) {
      return Promise.reject(error);
    }

    // ----------------------------------------------
    // Handle rate limiting: retry once
    // ----------------------------------------------

    if (status === 429) {
      if (originalRequest._rateLimitRetry) {
        return Promise.reject(error);
      }

      originalRequest._rateLimitRetry = true;

      const retryAfter = Number(
        error.response.headers?.['retry-after']
      );

      const delay =
        Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : 2000;

      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });

      return apiClient(originalRequest);
    }

    // ----------------------------------------------
    // Handle expired access token
    // ----------------------------------------------

    if (status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || '';

    const isAuthEndpoint = [
      '/admin/login',
      '/admin/refresh',
      '/admin/logout',
    ].some((endpoint) => requestUrl.includes(endpoint));

    if (isAuthEndpoint || originalRequest._retry) {
      window.dispatchEvent(new Event('auth:unauthorized'));

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Multiple failed requests share one refresh call.
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post('/admin/refresh')
          .finally(() => {
            refreshPromise = null;
          });
      }

      await refreshPromise;

      // Backend sets the new access-token cookie.
      // Retry the original request.
      return apiClient(originalRequest);
    } catch (refreshError) {
      window.dispatchEvent(new Event('auth:unauthorized'));

      return Promise.reject(refreshError);
    }
  }
);

// --------------------------------------------------
// Query Parameters Helper
// --------------------------------------------------

const buildQuery = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== ''
    ) {
      searchParams.append(key, String(value));
    }
  });

  const query = searchParams.toString();

  return query ? `?${query}` : '';
};

// --------------------------------------------------
// Authentication API
// --------------------------------------------------

export const authApi = {
  login: (email, password) =>
    apiClient.post('/admin/login', {
      email,
      password,
    }),

  getMe: () =>
    apiClient.get('/admin/me'),

  logout: () =>
    apiClient.post('/admin/logout'),

  refreshToken: () =>
    refreshClient.post('/admin/refresh'),
};

// --------------------------------------------------
// Services API
// --------------------------------------------------

export const servicesApi = {
  getAll: (params = {}) =>
    apiClient.get(`/services${buildQuery(params)}`),

  getBySlug: (slug) =>
    apiClient.get(`/services/${encodeURIComponent(slug)}`),
};

// --------------------------------------------------
// Testimonials API
// --------------------------------------------------

export const testimonialsApi = {
  getAll: (params = {}) =>
    apiClient.get(`/testimonials${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/testimonials/${encodeURIComponent(id)}`),

  create: (testimonialData) =>
    apiClient.post('/testimonials', testimonialData),

  update: (id, testimonialData) =>
    apiClient.patch(
      `/testimonials/${encodeURIComponent(id)}`,
      testimonialData
    ),

  delete: (id) =>
    apiClient.delete(`/testimonials/${encodeURIComponent(id)}`),
};

// --------------------------------------------------
// Blogs API
// --------------------------------------------------

export const blogsApi = {
  getAll: (params = {}) =>
    apiClient.get(`/blogs${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/blogs/${encodeURIComponent(id)}`),

  create: (blogData) =>
    apiClient.post('/blogs', blogData),

  update: (id, blogData) =>
    apiClient.patch(
      `/blogs/${encodeURIComponent(id)}`,
      blogData
    ),

  delete: (id) =>
    apiClient.delete(`/blogs/${encodeURIComponent(id)}`),
};

// --------------------------------------------------
// Gallery API
// --------------------------------------------------

export const galleryApi = {
  getAll: (params = {}) =>
    apiClient.get(`/gallery${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/gallery/${encodeURIComponent(id)}`),

  create: (itemData) =>
    apiClient.post('/gallery', itemData),

  update: (id, itemData) =>
    apiClient.patch(
      `/gallery/${encodeURIComponent(id)}`,
      itemData
    ),

  delete: (id) =>
    apiClient.delete(`/gallery/${encodeURIComponent(id)}`),

  getCategories: () =>
    apiClient.get('/gallery/categories'),
};

// --------------------------------------------------
// Courses API
// --------------------------------------------------

export const coursesApi = {
  getAll: (params = {}) =>
    apiClient.get(`/courses${buildQuery(params)}`),
};

// --------------------------------------------------
// Image Upload API
// --------------------------------------------------

export const uploadApi = {
  uploadImage: (file, folder = 'ohayo-institute') => {
    const formData = new FormData();

    formData.append('image', file);
    formData.append('folder', folder);

    return apiClient.post('/upload', formData);
  },

  updateImage: (
    file,
    oldUrl,
    folder = 'ohayo-institute'
  ) => {
    const formData = new FormData();

    formData.append('image', file);
    formData.append('url', oldUrl);
    formData.append('folder', folder);

    return apiClient.put('/upload', formData);
  },
};

// --------------------------------------------------
// Contact API
// --------------------------------------------------

export const contactApi = {
 

  submit: (formData) =>
    apiClient.post('/contact', formData),

  
};

// --------------------------------------------------
// Health Check API
// --------------------------------------------------

export const healthApi = {
  check: () =>
    apiClient.get('/health'),
};

// --------------------------------------------------
// Default Export
// --------------------------------------------------

export default apiClient;
