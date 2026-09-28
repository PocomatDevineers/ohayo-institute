import { request } from './apiClient.js'

export const fallbackCourses = [
  {
    level: 'N5',
    name: 'Beginner',
    body: 'Hiragana, katakana, basic vocabulary and survival Japanese for daily life.',
    duration: '3 months',
    price: '6,000',
    accent: '#22c55e',
    surface: '#f0fdf4',
    border: '#cae9d5',
  },
  {
    level: 'N4',
    name: 'Elementary',
    body: 'Grammar structures, 300 kanji, reading and listening comprehension.',
    duration: '4 months',
    price: '8,000',
    accent: '#3b82f6',
    surface: '#eff6ff',
    border: '#d8e6fd',
  },
  {
    level: 'N3',
    name: 'Intermediate',
    body: 'Complex grammar, 650 kanji, business vocabulary and writing.',
    duration: '5 months',
    price: '10,000',
    accent: '#ef4444',
    surface: '#fef2f2',
    border: '#fcdada',
  },
  {
    level: 'N2',
    name: 'Upper-Inter',
    body: 'Academic Japanese, 1000 kanji and university entrance exam preparation.',
    duration: '6 months',
    price: '12,000',
    accent: '#8b5cf6',
    surface: '#f5f3ff',
    border: '#e8defd',
  },
  {
    level: 'N1',
    name: 'Advanced',
    body: 'Native-level comprehension, abstract topics and a full JLPT N1 strategy.',
    duration: '8 months',
    price: '14,000',
    accent: '#f59e0b',
    surface: '#fffbeb',
    border: '#fdecce',
  },
]

export async function fetchCourses() {
  try {
    const res = await request('/courses')
    return res.data && res.data.length > 0 ? res.data : fallbackCourses
  } catch {
    return fallbackCourses
  }
}
