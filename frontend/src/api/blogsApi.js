import { request } from './apiClient.js'
import {
  blogFeatured,
  blogThumb1,
  blogThumb2,
  blogThumb4,
  blogCard1,
  blogCard2,
  blogCard3,
  blogCard4,
} from '../assets/index.js'

export const fallbackFeatured = {
  image: blogFeatured,
  title: 'Japan Becomes a Popular Study-Abroad Destination for Nepali Students',
  body: "Japan is becoming an increasingly popular destination for Nepali students who want to pursue higher education abroad. Students are attracted by Japan's quality education, advanced technology, safe environment, and career opportunities. Universities, colleges, vocational schools, and language institutions offer courses in areas such as information technology, business, engineering, hospitality, and healthcare. Studying in Japan also gives students an opportunity to experience Japanese culture, improve their language skills, and gain international exposure.",
}

export const fallbackSidePosts = [
  {
    image: blogThumb2,
    title: 'Growing Number of Nepali Students Choose Japan for Higher Education',
    date: 'August 8, 2026 Â· 10 min ago',
  },
  {
    image: blogThumb4,
    title: 'Japan Offers New Opportunities for International Students',
    date: 'August 8, 2026 Â· 10 min ago',
  },
  {
    image: blogThumb1,
    title: 'Scholarships Make Japan an Attractive Choice for Students',
    date: 'August 8, 2026 Â· 10 min ago',
  },
]

export const fallbackCards = [
  {
    image: blogCard1,
    title: 'Learning Japanese Becomes Important for Students Moving to Japan',
    body: 'Learning Japanese can make life easier for international students studying in Japan. Starting to learn the language before travelling can help students adjust more quickly to their new environment.',
    date: 'August 28, 2026',
  },
  {
    image: blogCard2,
    title: 'Studying in Japan Can Open Doors to Career Opportunities',
    body: 'Learning Japanese can make life easier for international students studying in Japan. Starting to learn the language before travelling can help students adjust more quickly to their new environment.',
    date: 'August 28, 2026',
  },
  {
    image: blogCard3,
    title: 'Students Advised to Research Before Applying to Japan',
    body: 'Learning Japanese can make life easier for international students studying in Japan. Starting to learn the language before travelling can help students adjust more quickly to their new environment.',
    date: 'August 28, 2026',
  },
  {
    image: blogCard4,
    title: 'Safe and Modern Lifestyle Attracts Students to Japan',
    body: 'Learning Japanese can make life easier for international students studying in Japan. Starting to learn the language before travelling can help students adjust more quickly to their new environment.',
    date: 'August 28, 2026',
  },
]

export async function fetchBlogs(type) {
  try {
    const endpoint = type ? `/blogs?type=${type}` : '/blogs'
    const res = await request(endpoint)
    return res.data
  } catch {
    if (type === 'featured') return [fallbackFeatured]
    if (type === 'side') return fallbackSidePosts
    if (type === 'card') return fallbackCards
    return [...fallbackSidePosts, ...fallbackCards]
  }
}

