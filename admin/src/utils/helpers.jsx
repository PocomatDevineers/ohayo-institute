/**
 * Shared utility functions for admin frontend
 * Centralized to avoid duplication across components
 */

// Generate initials from name (e.g., "John Doe" -> "JD")
export const generateInitials = (name) => {
  if (!name) return ''
  const parts = name.trim().split(' ')
  const firstLetter = parts[0] ? parts[0][0] : ''
  const lastLetter = parts[parts.length - 1] ? parts[parts.length - 1][0] : ''
  return `${firstLetter}${lastLetter}`.toUpperCase()
}

// Format date for display
export const formatDate = (dateStr) => {
  if (!dateStr) return 'No date'
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// Format rating for display (returns { filled, empty })
export const formatRatingDisplay = (rating) => {
  const num = Number(rating)
  if (!Number.isFinite(num)) return { filled: 5, empty: 0 }
  const filled = Math.min(5, Math.max(1, Math.round(num)))
  const empty = 5 - filled
  return { filled, empty }
}

// Truncate text with ellipsis
export const truncate = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trim()}...`
}

// Format file size
export const formatFileSize = (bytes) => {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

// Get relative time string (e.g., "2 hours ago")
export const getRelativeTime = (dateStr) => {
  if (!dateStr) return 'Unknown'
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now - date
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(dateStr)
}

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Format phone number for display
export const formatPhone = (phone) => {
  if (!phone) return ''
  // Remove non-digits
  const cleaned = phone.replace(/\D/g, '')
  // Format as needed (adjust for your locale)
  if (cleaned.length === 10) {
    return `${cleaned.slice(0,3)}-${cleaned.slice(3,6)}-${cleaned.slice(6)}`
  }
  return phone
}