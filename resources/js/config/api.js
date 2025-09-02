// API Configuration
const config = {
  // Base API URL - change this for different environments
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  
  // API endpoints
  endpoints: {
    // Auth endpoints
    register: '/register',
    login: '/login',
    logout: '/logout',
    user: '/user',
    
    // Todo endpoints
    todos: '/todos',
  }
}

// Helper function to get full URL
export const getApiUrl = (endpoint) => {
  const path = config.endpoints[endpoint] || endpoint
  // If endpoint already starts with /, remove it to avoid double slash
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${config.apiUrl}${cleanPath}`
}

// Axios instance configuration
export const apiConfig = {
  baseURL: config.apiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
}

export default config