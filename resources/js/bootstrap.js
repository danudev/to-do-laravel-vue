import axios from 'axios';
import { apiConfig } from './config/api';

window.axios = axios;

// Configure axios timeout (don't set baseURL here since we handle it manually)
window.axios.defaults.timeout = apiConfig.timeout;
window.axios.defaults.headers.common = {
  ...window.axios.defaults.headers.common,
  ...apiConfig.headers,
  'X-Requested-With': 'XMLHttpRequest'
};

// Setup CSRF token
let token = document.head.querySelector('meta[name="csrf-token"]');

if (token) {
    window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
} else {
    console.error('CSRF token not found: https://laravel.com/docs/csrf#csrf-x-csrf-token');
}
