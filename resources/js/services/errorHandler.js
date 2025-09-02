// Global Error Handler Service
export class ErrorHandler {
  static handle(error) {
    console.error('API Error:', error)
    
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response
      
      switch (status) {
        case 400:
          return this.handleBadRequest(data)
        case 401:
          return this.handleUnauthorized(data)
        case 403:
          return this.handleForbidden(data)
        case 404:
          return this.handleNotFound(data)
        case 422:
          return this.handleValidationError(data)
        case 429:
          return this.handleRateLimit(data)
        case 500:
          return this.handleServerError(data)
        default:
          return this.handleGenericError(data, status)
      }
    } else if (error.request) {
      // Network error
      return this.handleNetworkError()
    } else {
      // Other error
      return this.handleUnknownError(error.message)
    }
  }
  
  static handleBadRequest(data) {
    return {
      type: 'error',
      title: 'Bad Request',
      message: data.message || 'Invalid request. Please check your input and try again.',
      code: 400
    }
  }
  
  static handleUnauthorized(data) {
    // Clear stored auth data on 401
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    delete axios.defaults.headers.common['Authorization']
    
    return {
      type: 'error',
      title: 'Unauthorized',
      message: data.message || 'Your session has expired. Please login again.',
      code: 401,
      action: 'redirect_login'
    }
  }
  
  static handleForbidden(data) {
    return {
      type: 'error',
      title: 'Access Denied',
      message: data.message || 'You do not have permission to perform this action.',
      code: 403
    }
  }
  
  static handleNotFound(data) {
    return {
      type: 'error',
      title: 'Not Found',
      message: data.message || 'The requested resource was not found.',
      code: 404
    }
  }
  
  static handleValidationError(data) {
    const errors = data.errors || {}
    const firstError = Object.values(errors)[0]
    
    return {
      type: 'validation',
      title: 'Validation Error',
      message: data.message || 'Please check your input and try again.',
      errors: errors,
      firstError: Array.isArray(firstError) ? firstError[0] : firstError,
      code: 422
    }
  }
  
  static handleRateLimit(data) {
    return {
      type: 'error',
      title: 'Too Many Requests',
      message: data.message || 'You have made too many requests. Please wait and try again.',
      code: 429
    }
  }
  
  static handleServerError(data) {
    return {
      type: 'error',
      title: 'Server Error',
      message: data.message || 'Something went wrong on our end. Please try again later.',
      code: 500
    }
  }
  
  static handleNetworkError() {
    return {
      type: 'error',
      title: 'Network Error',
      message: 'Unable to connect to the server. Please check your internet connection and try again.',
      code: 'NETWORK_ERROR'
    }
  }
  
  static handleGenericError(data, status) {
    return {
      type: 'error',
      title: 'Error',
      message: data?.message || `An error occurred (Status: ${status})`,
      code: status
    }
  }
  
  static handleUnknownError(message) {
    return {
      type: 'error',
      title: 'Unknown Error',
      message: message || 'An unexpected error occurred',
      code: 'UNKNOWN'
    }
  }
  
  // Format error message for display
  static getDisplayMessage(error) {
    const handled = this.handle(error)
    return handled.firstError || handled.message
  }
  
  // Check if error should trigger logout
  static shouldLogout(error) {
    const handled = this.handle(error)
    return handled.action === 'redirect_login'
  }
}