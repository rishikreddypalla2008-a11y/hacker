import axios from 'axios';
import { handleMockRequest } from './mocks';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false'; // Default to true if not explicitly false

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request Interceptor: Attach JWT Bearer Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('aegis_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 Unauthorized & Redirect
let logoutHandler = null;
export const setLogoutHandler = (handler) => {
  logoutHandler = handler;
};

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (logoutHandler) {
        logoutHandler();
      } else {
        localStorage.removeItem('aegis_token');
        localStorage.removeItem('aegis_user');
        if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
          window.location.href = '/login?expired=true';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Wrapper method that routes through mock handler when USE_MOCKS is active
export const request = async (config) => {
  if (USE_MOCKS) {
    return handleMockRequest(config);
  }
  const response = await apiClient(config);
  return response.data;
};

export default apiClient;
