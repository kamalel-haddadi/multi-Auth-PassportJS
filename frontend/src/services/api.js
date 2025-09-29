import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000'

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for sending httpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  }
})

// API functions
export const authAPI = {
  // Register new user
  register: async (email, password, username) => {
    const response = await api.post('/auth/register', {
      email,
      password,
      username
    })
    return response.data
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password
    })
    return response.data
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },

  // Refresh token
  refreshToken: async () => {
    const response = await api.post('/auth/refresh-token')
    return response.data
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/profile/api')
    return response.data
  }
}

// Add response interceptor for automatic token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        await authAPI.refreshToken()
        return api(originalRequest)
      } catch (refreshError) {
        // Refresh failed, redirect to login
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api
