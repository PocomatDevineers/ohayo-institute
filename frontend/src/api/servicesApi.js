import { request } from './apiClient.js'
import { services as localServices, getServiceBySlug as getLocalServiceBySlug } from '../data/services.js'

export async function fetchServices() {
  try {
    const res = await request('/services')
    return res.data && res.data.length > 0 ? res.data : localServices
  } catch {
    return localServices
  }
}

export async function fetchServiceBySlug(slug) {
  try {
    const res = await request(`/services/${slug}`)
    return res.data || getLocalServiceBySlug(slug)
  } catch {
    return getLocalServiceBySlug(slug)
  }
}
