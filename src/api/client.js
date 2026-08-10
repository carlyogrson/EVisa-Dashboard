import axios from 'axios'

export const API_BASE = 'http://localhost:5000/api'

const api = axios.create({ baseURL: API_BASE })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('evisa_staff_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
