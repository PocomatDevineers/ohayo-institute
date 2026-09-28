import { request } from './apiClient.js'

export async function submitContactForm(formData) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  })
}

export async function fetchContactInquiries() {
  return request('/contact')
}
