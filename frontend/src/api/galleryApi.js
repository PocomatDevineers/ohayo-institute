import { request } from './apiClient.js'
import { galleryImages } from '../assets/index.js'

function getCategoryForSrc(src, idx) {
  const str = String(src).toLowerCase()
  if (str.includes('tanabata')) return 'Culture'
  if (str.includes('gallery-1-') || str.includes('gallery-14-') || str.includes('gallery-15-')) return 'Achievements'
  if (str.includes('gallery-2-') || str.includes('gallery-5-') || str.includes('gallery-6-') || str.includes('gallery-8-')) return 'Campus'
  if (str.includes('gallery-3-') || str.includes('gallery-4-') || str.includes('gallery-7-') || str.includes('gallery-9-') || str.includes('gallery-10-')) return 'Orientation'
  if (str.includes('ohayoimg') || str.includes('shreejan') || str.includes('ja-')) return 'Language Class'
  
  // Alternate for balanced fallback distribution
  const cats = ['Culture', 'Language Class', 'Achievements', 'Campus', 'Orientation', 'General']
  return cats[idx % cats.length]
}

// Fallback gallery images formatted as objects with categories
export const fallbackGallery = galleryImages.map((src, idx) => ({
  _id: `fallback_${idx + 1}`,
  title: `Ohayo Educational Institute ${idx + 1}`,
  imageUrl: src,
  category: getCategoryForSrc(src, idx),
  caption: 'Moments at Ohayo Educational Institute',
  order: idx + 1,
}))

export async function fetchGallery(category = '') {
  try {
    const endpoint = category ? `/gallery?category=${encodeURIComponent(category)}` : '/gallery'
    const res = await request(endpoint)
    if (res.data && res.data.length > 0) {
      return res.data
    }
    return fallbackGallery
  } catch (err) {
    console.warn('[Gallery API] Using fallback gallery images:', err.message)
    if (category) {
      return fallbackGallery.filter((item) => item.category?.toLowerCase() === category.toLowerCase())
    }
    return fallbackGallery
  }
}
