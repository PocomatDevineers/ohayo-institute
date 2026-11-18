import { request } from './apiClient.js'
import {
  avatarOne,
  avatarTwo,
  avatarThree,
  avatar
  
  Four,
} from '../assets/index.js'

export const fallbackTestimonials = [
  {
    name: 'Ankit Ale',
    avatar: avatarOne,
    quote:
      'The team was friendly, professional and always ready to answer my questions. They guided me through the whole process and made it far less stressful.',
  },
  {
    name: 'Rojan Gurung',
    avatar: avatarTwo,
    quote:
      'Classes were practical and the teachers were patient. I cleared N4 on my first attempt and my documents were ready well before the deadline.',
  },
  {
    name: 'Ashim Malla',
    avatar: avatarThree,
    quote:
      'Counselling was honest about what I could and could not apply for. That saved me a lot of time and money.',
  },
  {
    name: 'Ritik Gurung',
    avatar: avatarFour,
    quote:
      'Excellent consultancy service â€” professional, responsive and very helpful throughout the visa process. Highly recommended.',
  },
]

export async function fetchTestimonials() {
  try {
    const res = await request('/testimonials')
    return res.data && res.data.length > 0 ? res.data : fallbackTestimonials
  } catch {
    return fallbackTestimonials
  }
}

