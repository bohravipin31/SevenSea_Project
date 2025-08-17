import api from './axios.config';

// Types for dashboard data
export interface DashboardStats {
  totalUsers: number;
  totalBookings: number;
  totalRevenue: number;
  activeBookings: number;
  totalVehicles: number;
  bookingsByType: Array<{
    type: string;
    count: number;
  }>;
  recentActivities: Array<{
    id: number;
    action: string;
    admin: {
      name: string;
    };
    createdAt: string;
  }>;
}

// User types
export interface GetUsersParams {
  search?: string;
  status?: 'all' | 'active' | 'suspended' | 'banned';
  sortBy?: string;
  page?: number;
  limit?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'suspended' | 'banned';
  createdAt: string;
  totalBookings?: number;
  totalSpending?: number;
}

export interface UserResponse {
  users: User[];
  pagination: {
    total: number;
    pages: number;
    page: number;
    limit: number;
  };
}

// Vehicle types
export interface VehicleDetails {
  image: string;
  location: string;
  price: number;
  currency: string;
  transmission: string;
  fuelType: string;
  features: string[];
  mileageLimit: string;
  selfDrive: boolean;
  minDays: number;
  securityDeposit: number;
  seats?: number;
  engineCC?: number;
  availableWithDriver?: boolean;
}

export interface Vehicle {
  id: number;
  name: string;
  type: 'car' | 'bike';
  details: VehicleDetails;
  availableLocations: string[];
  popularRoutes: string[];
  status: 'available' | 'maintenance' | 'booked';
}

export interface VehicleResponse {
  vehicles: Vehicle[];
  pagination: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
}

// Booking types
export interface Booking {
  id: number;
  type: string;
  status: string;
  createdAt: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
  details: {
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

export interface BookingResponse {
  bookings: Booking[];
  pagination: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
}

export interface UserActivity {
  id: number;
  action: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
  details: any;
  createdAt: string;
}

export interface UserActivityResponse {
  activities: UserActivity[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface AdminProfile {
  id: number;
  name: string;
  email: string;
  adminId: string;
  lastLogin: string;
}

export interface SystemSettings {
  sessionTimeout: number;
  paginationLimit: number;
  statsRefreshInterval: number;
  loggingLevel: 'debug' | 'info' | 'warn' | 'error';
}

/**
 * AdminDashboardAPI - Service for all admin dashboard related endpoints
 */
export class AdminDashboardAPI {
  private static readonly BASE_PATH = '/api/admin';

  /**
   * Get dashboard statistics
   * @returns Dashboard statistics
   */
  public static async getDashboardStats(): Promise<DashboardStats> {
    try {
      console.log('🔍 Fetching admin dashboard stats...');
      const response = await api.get<ApiResponse<{
        stats: {
          totalUsers: number;
          totalBookings: number;
          totalRevenue: number;
          activeBookings: number;
          totalVehicles: number;
        };
        bookingsByType: Array<{ type: string; count: number }>;
        recentActivities: Array<{ 
          id: number; 
          action: string; 
          admin: { name: string }; 
          createdAt: string 
        }>;
      }>>(
        `${this.BASE_PATH}/dashboard/stats`
      );
      console.log('✅ Admin dashboard stats raw response:', response);
      console.log('✅ Admin dashboard stats data:', response.data);
      
      // Extract the data from the nested response structure
      const responseData = response.data.data;
      
      // The backend might return either a flat structure or a nested one with 'stats'
      let result: DashboardStats;
      
      if ('stats' in responseData) {
        // Nested structure
        const { stats, bookingsByType, recentActivities } = responseData;
        result = {
          ...stats,
          bookingsByType,
          recentActivities
        };
      } else {
        // Flat structure
        result = responseData as unknown as DashboardStats;
      }
      
      console.log('✅ Processed dashboard stats:', result);
      return result;
    } catch (error: any) {
      console.error('❌ Error fetching admin dashboard stats:', error);
      if (error.response) {
        console.error('❌ Response status:', error.response.status);
        console.error('❌ Response data:', error.response.data);
      }
      // Return empty data structure if the API call fails
      return {
        totalUsers: 0,
        totalBookings: 0,
        totalRevenue: 0,
        activeBookings: 0,
        totalVehicles: 0,
        bookingsByType: [],
        recentActivities: []
      };
    }
  }

  /**
   * Get users with filtering and pagination
   */
  public static async getUsers(params: GetUsersParams): Promise<UserResponse> {
    try {
      console.log('🔍 Fetching admin users with params:', params);
      const response = await api.get<ApiResponse<UserResponse>>('/api/admin/users', { params });
      console.log('✅ Admin users response:', response.data);
      return response.data.data;
    } catch (error: any) {
      console.error('❌ Error fetching users:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      return { users: [], pagination: { total: 0, page: 1, pages: 1, limit: 10 } };
    }
  }

  /**
   * Update user status
   */
  public static async updateUserStatus(userId: number, isVerified: boolean): Promise<void> {
    try {
      console.log(`Updating user ${userId} status to ${isVerified}`);
      await api.patch(`${this.BASE_PATH}/users/${userId}/status`, { isVerified });
    } catch (error) {
      console.error('Error updating user status:', error);
      throw error;
    }
  }

  /**
   * Get vehicles with filtering and pagination
   */
  public static async getVehicles(params: {
    type?: 'car' | 'bike';
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<VehicleResponse> {
    try {
      console.log('Fetching vehicles with params:', params);
      const response = await api.get<ApiResponse<VehicleResponse>>(
        `${this.BASE_PATH}/vehicles`,
        { params }
      );
      console.log('Vehicles response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      return { vehicles: [], pagination: { total: 0, page: 1, pages: 1, limit: 10 } };
    }
  }

  /**
   * Add new vehicle
   */
  public static async addVehicle(vehicleData: Partial<Vehicle>): Promise<Vehicle> {
    try {
      console.log('Adding new vehicle:', vehicleData);
      const response = await api.post<ApiResponse<Vehicle>>(
        `${this.BASE_PATH}/vehicles`,
        vehicleData
      );
      return response.data.data;
    } catch (error) {
      console.error('Error adding vehicle:', error);
      throw error;
    }
  }

  /**
   * Update existing vehicle
   */
  public static async updateVehicle(id: number, vehicleData: Partial<Vehicle>): Promise<Vehicle> {
    try {
      console.log(`Updating vehicle ${id}:`, vehicleData);
      const response = await api.put<ApiResponse<Vehicle>>(
        `${this.BASE_PATH}/vehicles/${id}`,
        vehicleData
      );
      return response.data.data;
    } catch (error) {
      console.error('Error updating vehicle:', error);
      throw error;
    }
  }

  /**
   * Delete vehicle
   */
  public static async deleteVehicle(id: number): Promise<void> {
    try {
      console.log(`Deleting vehicle ${id}`);
      await api.delete(`${this.BASE_PATH}/vehicles/${id}`);
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      throw error;
    }
  }

  /**
   * Get bookings with filtering and pagination
   */
  public static async getBookings(params: {
    userId?: number;
    type?: string;
    status?: string;
    dateRange?: { start: Date; end: Date };
    page?: number;
    limit?: number;
  }): Promise<BookingResponse> {
    try {
      console.log('Fetching bookings with params:', params);
      const response = await api.get<ApiResponse<BookingResponse>>(
        `${this.BASE_PATH}/bookings`,
        { params }
      );
      console.log('Bookings response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return { bookings: [], pagination: { total: 0, page: 1, pages: 1, limit: 10 } };
    }
  }

  /**
   * Update booking status
   */
  public static async updateBookingStatus(bookingId: number, status: string): Promise<Booking> {
    try {
      console.log(`Updating booking ${bookingId} status to ${status}`);
      const response = await api.patch<ApiResponse<Booking>>(
        `${this.BASE_PATH}/bookings/${bookingId}/status`,
        { status }
      );
      return response.data.data;
    } catch (error) {
      console.error('Error updating booking status:', error);
      throw error;
    }
  }

  /**
   * Get user activities with pagination
   */
  public static async getUserActivities(params: {
    page?: number;
    limit?: number;
  }): Promise<UserActivityResponse> {
    try {
      console.log('🔍 Fetching user activities with params:', params);
      const response = await api.get<ApiResponse<UserActivityResponse>>(
        `${this.BASE_PATH}/user-activities`,
        { params }
      );
      console.log('✅ User activities response:', response.data);
      return response.data.data;
    } catch (error: any) {
      console.error('❌ Error fetching user activities:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      return { activities: [], pagination: { total: 0, page: 1, pages: 1, limit: 10 } };
    }
  }

  /**
   * Ban a user
   */
  public static async banUser(userId: number): Promise<void> {
    try {
      console.log(`🔒 Banning user ${userId}`);
      await api.post(`${this.BASE_PATH}/users/${userId}/ban`);
    } catch (error: any) {
      console.error('❌ Error banning user:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      throw error;
    }
  }

  /**
   * Delete a user
   */
  public static async deleteUser(userId: number): Promise<void> {
    try {
      console.log(`🗑️ Deleting user ${userId}`);
      await api.delete(`${this.BASE_PATH}/users/${userId}`);
    } catch (error: any) {
      console.error('❌ Error deleting user:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      throw error;
    }
  }

  /**
   * Get user's location
   */
  public static async getUserLocation(userId: number): Promise<{
    latitude: number;
    longitude: number;
    lastUpdate: Date;
  } | null> {
    try {
      console.log(`🔍 Fetching location for user ${userId}`);
      const response = await api.get<ApiResponse<{
        latitude: number;
        longitude: number;
        lastUpdate: string;
      }>>(`${this.BASE_PATH}/users/${userId}/location`);
      console.log('✅ User location response:', response.data);
      
      if (!response.data.success) {
        return null;
      }
      
      return {
        ...response.data.data,
        lastUpdate: new Date(response.data.data.lastUpdate)
      };
    } catch (error: any) {
      console.error('❌ Error fetching user location:', error);
      return null;
    }
  }

  static async getAdminProfile(): Promise<AdminProfile> {
    try {
      const response = await api.get<ApiResponse<AdminProfile>>(`${this.BASE_PATH}/profile`);
      if (!response.data.success) {
        throw new Error('Failed to fetch admin profile');
      }
      return response.data.data;
    } catch (error) {
      console.error('Error fetching admin profile:', error);
      throw error;
    }
  }

  static async updateSystemSettings(settings: SystemSettings): Promise<void> {
    try {
      await api.put<ApiResponse<void>>(`${this.BASE_PATH}/settings`, settings);
    } catch (error) {
      console.error('Error updating system settings:', error);
      throw error;
    }
  }
} 