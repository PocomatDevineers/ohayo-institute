const API_BASE_URL =`${import.meta.env.VITE_API_URL}/api`

export function getToken() {
  return localStorage.getItem('ohayo_admin_token')
}

export function setToken(token) {
  if (token) {
    localStorage.setItem('ohayo_admin_token', token)
  } else {
    localStorage.removeItem('ohayo_admin_token')
  }
}

export function removeToken() {
  localStorage.removeItem('ohayo_admin_token')
}

async function request(endpoint, options = {}) {

  console.log(API_BASE_URL)
  const token = getToken()
  const headers = {
    ...options.headers,
  }

  // Only set application/json if not sending FormData
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      if (response.status === 401 && !endpoint.includes('/login')) {
        // Token expired or invalid
        removeToken()
        window.dispatchEvent(new Event('auth:unauthorized'))
      }
      if (response.status === 500 || response.status === 504) {
        throw new Error(
          data.message || 'Server timeout or connection issue. Please ensure backend is running.'
        )
      }
      throw new Error(data.message || `Request failed with status ${response.status}`)
    }

    return data
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to backend server. Please verify port 5000 is running.')
    }
    throw error
  }
}

// Authentication API
export const authApi = {
  login: async (email, password) => {
    return await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },
  getMe: async () => {
    return await request('/auth/me', {
      method: 'GET',
    })
  },
}

// Gallery API (CRUD)
export const galleryApi = {
  getAll: async (category = '') => {
    const q = category ? `?category=${encodeURIComponent(category)}` : ''
    return await request(`/gallery${q}`)
  },
  getById: async (id) => {
    return await request(`/gallery/${id}`)
  },
  create: async (itemData) => {
    return await request('/gallery', {
      method: 'POST',
      body: JSON.stringify(itemData),
    })
  },
  update: async (id, itemData) => {
    return await request(`/gallery/${id}`, {
      method: 'PUT',
      body: JSON.stringify(itemData),
    })
  },
  delete: async (id) => {
    return await request(`/gallery/${id}`, {
      method: 'DELETE',
    })
  },
}

// Blogs API (CRUD)
export const blogsApi = {
  getAll: async (type = '') => {
    const q = type ? `?type=${encodeURIComponent(type)}` : ''
    return await request(`/blogs${q}`)
  },
  getById: async (id) => {
    return await request(`/blogs/${id}`)
  },
  create: async (blogData) => {
    return await request('/blogs', {
      method: 'POST',
      body: JSON.stringify(blogData),
    })
  },
  update: async (id, blogData) => {
    return await request(`/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(blogData),
    })
  },
  delete: async (id) => {
    return await request(`/blogs/${id}`, {
      method: 'DELETE',
    })
  },
}

// Image upload API
export const uploadApi = {
  uploadImage: async (file) => {
    const formData = new FormData()
    formData.append('image', file)
    return await request('/upload', {
      method: 'POST',
      body: formData,
    })
  },
}

// Health check API
export const healthApi = {
  check: async () => {
    return await request('/health')
  },
}

// Contact inquiries API
export const contactApi = {
  getAll: async () => {
    return await request('/contact')
  },
  delete: async (id) => {
    return await request(`/contact/${id}`, {
      method: 'DELETE',
    })
  },
}

// Student Feedback / Testimonials API (CRUD)
export const testimonialsApi = {
  getAll: async () => {
    return await request('/testimonials')
  },
  getById: async (id) => {
    return await request(`/testimonials/${id}`)
  },
  create: async (testimonialData) => {
    return await request('/testimonials', {
      method: 'POST',
      body: JSON.stringify(testimonialData),
    })
  },
  update: async (id, testimonialData) => {
    return await request(`/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(testimonialData),
    })
  },
  delete: async (id) => {
    return await request(`/testimonials/${id}`, {
      method: 'DELETE',
    })
  },
}
