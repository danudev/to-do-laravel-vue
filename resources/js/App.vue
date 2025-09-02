<template>
  <div>
    <!-- Show TodoApp if authenticated -->
    <TodoApp 
      v-if="isAuthenticated" 
      :user="user"
      @logout="handleLogout" 
    />
    
    <!-- Show Auth forms if not authenticated -->
    <div v-else>
      <LoginForm 
        v-if="showLogin" 
        @loginSuccess="handleAuthSuccess"
        @showRegister="showLogin = false" 
      />
      <RegisterForm 
        v-else 
        @registerSuccess="handleAuthSuccess"
        @showLogin="showLogin = true" 
      />
    </div>
  </div>
</template>

<script>
import TodoApp from './components/TodoApp.vue'
import LoginForm from './components/LoginForm.vue'
import RegisterForm from './components/RegisterForm.vue'
import { getApiUrl } from './config/api'

export default {
  name: 'App',
  components: {
    TodoApp,
    LoginForm,
    RegisterForm
  },
  
  data() {
    return {
      user: null,
      token: null,
      showLogin: true
    }
  },
  
  computed: {
    isAuthenticated() {
      return this.user && this.token
    }
  },
  
  async mounted() {
    await this.checkAuth()
    
    // Handle browser back/forward navigation
    window.addEventListener('popstate', this.handleBrowserNavigation)
  },
  
  beforeUnmount() {
    // Clean up event listener
    window.removeEventListener('popstate', this.handleBrowserNavigation)
  },
  
  methods: {
    async checkAuth() {
      // Check if token exists in localStorage
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      
      if (token && user) {
        try {
          // Set axios header
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
          
          // Verify token with API
          const response = await axios.get(getApiUrl('user'))
          
          // Token is valid
          this.token = token
          this.user = JSON.parse(user)
        } catch (error) {
          // Token is invalid, clear it
          console.error('Token verification failed:', error)
          this.clearAuth()
        }
      }
    },
    
    handleAuthSuccess(data) {
      this.user = data.user
      this.token = data.token
    },
    
    async handleLogout() {
      try {
        await axios.post(getApiUrl('logout'))
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.clearAuth()
      }
    },
    
    clearAuth() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      delete axios.defaults.headers.common['Authorization']
      
      // Push new state to prevent going back to authenticated pages
      if (window.history.state !== 'logged_out') {
        window.history.pushState('logged_out', '', window.location.pathname)
      }
    },
    
    handleBrowserNavigation(event) {
      // If user is not authenticated and tries to navigate back
      if (!this.isAuthenticated) {
        // Prevent going back to authenticated pages
        if (window.history.state !== 'logged_out') {
          window.history.pushState('logged_out', '', window.location.pathname)
        }
      }
    }
  }
}
</script>