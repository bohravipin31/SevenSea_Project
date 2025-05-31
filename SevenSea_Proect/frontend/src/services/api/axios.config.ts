import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { toast } from 'react-hot-toast';

// Base API configuration
const API_URL = 'http://localhost:3000';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for API calls
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    // Check if this is an admin route
    const isAdminRoute = config.url?.includes('/api/admin');
    const adminToken = localStorage.getItem('adminToken');
    const userToken = localStorage.getItem('token');
    
    if (config.headers) {
      // Use admin token for admin routes, otherwise use regular token
      if (isAdminRoute && adminToken) {
        config.headers.Authorization = `Bearer ${adminToken}`;
      } else if (userToken) {
        config.headers.Authorization = `Bearer ${userToken}`;
      }
    }
    
    return config;
  },
  (error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error);
  }
);

// Response interceptor for API calls
api.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  async (error: AxiosError): Promise<any> => {
    const isAdminRoute = error.config?.url?.includes('/api/admin');
    
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      if (isAdminRoute) {
        // Clear admin token for admin routes
        localStorage.removeItem('adminToken');
        toast.error('Your admin session has expired. Please login again.');
      } else {
        // Clear regular token for user routes
        localStorage.removeItem('token');
        toast.error('Your session has expired. Please login again.');
      }
      
      // Redirect to login page
      window.location.href = '/login';
      return Promise.reject(error);
    }
    
    // Handle other errors
    const errorMessage = 
      error.response?.data && typeof error.response.data === 'object' && 'message' in error.response.data
        ? (error.response.data as { message: string }).message
        : 'An unexpected error occurred. Please try again.';
    
    // Show error toast for non-401 errors
    if (error.response?.status !== 401) {
      toast.error(errorMessage);
    }
    
    return Promise.reject(error);
  }
);

export default api; 