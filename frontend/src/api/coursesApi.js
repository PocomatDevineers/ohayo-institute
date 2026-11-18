import { request } from './apiClient.js'

export const fallbackCourses = [
  {
    level: 'N5',
    name: 'Beginner',
    body: 'Hiragana, katakana, basic vocabulary and survival Japanese for daily life.',
    duration: '3 months',
    accent: '#22c55e',
    surface: '#f0fdf4',
    border: '#cae9d5',
  },
  {
    level: 'N4',
    name: 'Elementary',
    body: 'Grammar structures, 300 kanji, reading and listening comprehension.',
    duration: '4 months',
    accent: '#3b82f6',
    surface: '#eff6ff',
    border: '#d8e6fd',
  },
  {
    level: 'N3',
    name: 'Intermediate',
    body: 'Complex grammar, 650 kanji, business vocabulary and writing.',
    duration: '5 months',
    accent: '#ef4444',
    surface: '#fef2f2',
    border: '#fcdada',
  },
]

export async function fetchCourses() {
  try {
    const res = await request('/courses')
    const list = res.data && res.data.length > 0 ? res.data : fallbackCourses
    return list.filter((c) => ['N5', 'N4', 'N3'].includes(c.level))
  } catch {
    return fallbackCourses
  }
}
