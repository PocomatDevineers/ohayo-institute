import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

// --------------------------------------------------
// Axios response interceptor
// Handles expired access tokens, rate limits, and error messages.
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

    // Handle rate limiting: retry once.
    if (status === 429) {
      if (originalRequest._rateLimitRetry) {
        return Promise.reject(error);
      }

      originalRequest._rateLimitRetry = true;

      const retryAfter = Number(
        error.response.headers?.['retry-after']
      );

      const delay = Number.isFinite(retryAfter) && retryAfter > 0
        ? retryAfter * 1000
        : 2000;

      await new Promise((resolve) => setTimeout(resolve, delay));

      return apiClient(originalRequest);
    }

    // Only refresh access tokens for 401 responses.
    if (status !== 401) {
      // Extract and propagate server error message
      const serverMessage = error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.statusText ||
        'An unexpected error occurred';

      // Reject with enhanced error object containing server message
      const enhancedError = new Error(serverMessage);
      enhancedError.statusCode = status;
      enhancedError.responseData = error.response.data;
      throw enhancedError;
    }

    const requestUrl = originalRequest.url || '';

    // Never refresh authentication endpoints.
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
      // Multiple failed requests share one refresh operation.
      if (!refreshPromise) {
        refreshPromise = apiClient
          .post('/admin/refresh')
          .finally(() => {
            refreshPromise = null;
          });
      }

      await refreshPromise;

      // The backend has now set the new access-token cookie.
      return apiClient(originalRequest);
    } catch (refreshError) {
      window.dispatchEvent(new Event('auth:unauthorized'));

      // Extract error message from refresh failure
      const refreshMessage = refreshError.response?.data?.message ||
        refreshError.response?.data?.error ||
        'Session expired, please log in again';

      const enhancedError = new Error(refreshMessage);
      enhancedError.statusCode = refreshError.status;
      throw enhancedError;
    }
  }
);

// --------------------------------------------------
// Helper for query parameters
// --------------------------------------------------

const buildQuery = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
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

  updateProfile:(id,email)=>
    apiClient.patch('/admin/profile-update',{id:id,email:email}),

  logout: () =>
    apiClient.post('/admin/logout'),

  refreshToken: () =>
    apiClient.post('/admin/refresh'),
};

// --------------------------------------------------
// Gallery API
// --------------------------------------------------

export const galleryApi = {
  getAll: (params = {}) =>
    apiClient.get(`/gallery${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/gallery/${id}`),

  create: (itemData) =>
    apiClient.post('/gallery', itemData),

  update: (id, itemData) =>
    apiClient.patch(`/gallery/${id}`, itemData),

  delete: (id) =>
    apiClient.delete(`/gallery/${id}`),

  getCategories: () =>
    apiClient.get('/gallery/categories'),
};

// --------------------------------------------------
// Blogs API
// --------------------------------------------------

export const blogsApi = {
  getAll: (params = {}) =>
    apiClient.get(`/blogs${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/blogs/${id}`),

  create: (blogData) =>
    apiClient.post('/blogs', blogData),

  update: (id, blogData) =>
    apiClient.patch(`/blogs/${id}`, blogData),

  delete: (id) =>
    apiClient.delete(`/blogs/${id}`),
};

// --------------------------------------------------
// Image upload API
// --------------------------------------------------

export const uploadApi = {
  uploadImage: (file, folder = 'ohayo-institute') => {
    const formData = new FormData();

    formData.append('image', file);
    formData.append('folder', folder);

    return apiClient.post('/upload', formData);
  },

  updateImage: (file, oldUrl, folder = 'ohayo-institute') => {
    const formData = new FormData();

    formData.append('image', file);
    formData.append('url', oldUrl);
    formData.append('folder', folder);

    return apiClient.put('/upload', formData);
  },
};

// --------------------------------------------------
// Health check API
// --------------------------------------------------

export const healthApi = {
  check: () =>
    apiClient.get('/health'),
};

// --------------------------------------------------
// Contact API
// --------------------------------------------------

export const contactApi = {
  getAll: (params = {}) =>
    apiClient.get(`/contact${buildQuery(params)}`),

  delete: (id) =>
    apiClient.delete(`/contact/${id}`),
};

// --------------------------------------------------
// Testimonials API
// --------------------------------------------------

export const testimonialsApi = {
  getAll: (params = {}) =>
    apiClient.get(`/testimonials${buildQuery(params)}`),

  getById: (id) =>
    apiClient.get(`/testimonials/${id}`),

  create: (testimonialData) =>
    apiClient.post('/testimonials', testimonialData),

  update: (id, testimonialData) =>
    apiClient.patch(`/testimonials/${id}`, testimonialData),

  delete: (id) =>
    apiClient.delete(`/testimonials/${id}`),
};

export default apiClient;