import api from './axios.config';

// Types for dashboard data
export interface BookingSummary {
  totalBookings: number;
  bookingsByStatus: Array<{ status: string; count: number }>;
  bookingsByType: Array<{ type: string; count: number }>;
  totalSpending: number;
  recentBookings: Array<BookingDetails>;
}

export interface BookingDetails {
  id: number;
  type: string;
  status: string;
  createdAt: string;
  details?: {
    destination?: string;
    startDate?: string;
    endDate?: string;
    passengers?: number;
    roomType?: string;
    [key: string]: any;
  };
  payment: {
    amount: number;
    currency: string;
  };
}

export interface ProfileUpdateData {
  name?: string;
  phone?: string;
  address?: string;
  profileImage?: string;
}

export interface PasswordUpdateData {
  currentPassword: string;
  newPassword: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * UserDashboardAPI - Service for all user dashboard related endpoints
 */
export class UserDashboardAPI {
  private static readonly BASE_PATH = '/api/users';

  /**
   * Get dashboard summary data
   * @returns Dashboard summary including bookings, spending, etc.
   */
  public static async getDashboardSummary(): Promise<BookingSummary> {
    try {
      const response = await api.get<ApiResponse<BookingSummary>>(
        `${this.BASE_PATH}/dashboard/summary`
      );
      
      // The backend returns { success: true, data: { ... } }
      return response.data.data;
    } catch (error) {
      console.error('Error fetching dashboard summary:', error);
      // If backend call fails, return empty data structure
      return {
        totalBookings: 0,
        bookingsByStatus: [],
        bookingsByType: [],
        totalSpending: 0,
        recentBookings: []
      };
    }
  }

  /**
   * Get user's bookings
   * @returns Array of user bookings
   */
  public static async getUserBookings(): Promise<BookingDetails[]> {
    try {
      const response = await api.get<ApiResponse<BookingDetails[]>>(
        `${this.BASE_PATH}/dashboard/bookings`
      );
      
      return response.data.data;
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      return [];
    }
  }

  /**
   * Update user profile
   * @param data Profile data to update
   * @returns Updated user data
   */
  public static async updateProfile(data: ProfileUpdateData): Promise<any> {
    try {
      const response = await api.put<ApiResponse<any>>(
        `${this.BASE_PATH}/profile/update`,
        data
      );
      
      return response.data.data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }

  /**
   * Update user password
   * @param data Password update data
   * @returns Success message
   */
  public static async updatePassword(data: PasswordUpdateData): Promise<string> {
    try {
      const response = await api.put<ApiResponse<any>>(
        `${this.BASE_PATH}/profile/password`,
        data
      );
      
      return response.data.message || 'Password updated successfully';
    } catch (error) {
      console.error('Error updating password:', error);
      throw error;
    }
  }
} 