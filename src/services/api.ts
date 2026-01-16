import axios, { AxiosInstance, AxiosError } from 'axios';
import type { 
  DashboardStatsResponse, 
  RecentInvoicesResponse, 
  LowStockProductsResponse,
  AdminProfileResponse 
} from '../types';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for adding auth tokens if needed
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response) {
          // Server responded with error status
          const errorMessage = (error.response.data as { message?: string })?.message || 'An error occurred';
          return Promise.reject({
            message: errorMessage,
            status: error.response.status,
            errors: (error.response.data as { errors?: Record<string, string[]> })?.errors,
          });
        } else if (error.request) {
          // Request was made but no response received
          return Promise.reject({
            message: 'Network error. Please check your connection.',
            status: 0,
          });
        } else {
          // Something else happened
          return Promise.reject({
            message: error.message || 'An unexpected error occurred',
          });
        }
      }
    );
  }

  async getDashboardStats(): Promise<DashboardStatsResponse> {
    const response = await this.client.get<DashboardStatsResponse>('/dashboard/stats');
    return response.data;
  }

  async getRecentInvoices(): Promise<RecentInvoicesResponse> {
    const response = await this.client.get<RecentInvoicesResponse>('/invoices/recent');
    return response.data;
  }

  async getLowStockProducts(): Promise<LowStockProductsResponse> {
    const response = await this.client.get<LowStockProductsResponse>('/products/low-stock');
    return response.data;
  }

  async getAdminProfile(): Promise<AdminProfileResponse> {
    const response = await this.client.get<AdminProfileResponse>('/admin/profile');
    return response.data;
  }
}

export const apiService = new ApiService();

