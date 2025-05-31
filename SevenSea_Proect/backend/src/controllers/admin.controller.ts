import { Request, Response } from 'express';
import { AdminService } from '../services/admin.service';
import { User } from '../entities/User';
import { UserActivityService } from '../services/userActivity.service';
import { LocationService } from '../services/location.service';

export class AdminController {
    /**
     * Get dashboard statistics
     */
    static async getDashboardStats(req: Request, res: Response) {
        try {
            console.log('🔍 Fetching admin dashboard stats');
            const stats = await AdminService.getDashboardStats();
            console.log('✅ Dashboard stats retrieved:', JSON.stringify(stats, null, 2));
            res.json({
                success: true,
                data: stats
            });
        } catch (error) {
            console.error('❌ Error getting dashboard stats:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching dashboard statistics'
            });
        }
    }

    /**
     * Get users with filters
     */
    static async getUsers(req: Request, res: Response) {
        try {
            const filters = {
                search: req.query.search as string,
                status: req.query.status as 'all' | 'active' | 'suspended' | 'banned',
                sortBy: req.query.sortBy as string,
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10
            };

            const result = await AdminService.getUsers(filters);
            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            console.error('Error getting users:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching users'
            });
        }
    }

    /**
     * Get vehicles with filters
     */
    static async getVehicles(req: Request, res: Response) {
        try {
            const filters = {
                type: req.query.type as 'car' | 'bike',
                status: req.query.status as string,
                search: req.query.search as string,
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10
            };

            const result = await AdminService.getVehicles(filters);
            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            console.error('Error getting vehicles:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching vehicles'
            });
        }
    }

    /**
     * Add new vehicle
     */
    static async addVehicle(req: Request, res: Response) {
        try {
            const vehicle = await AdminService.upsertVehicle(req.body);
            res.status(201).json({
                success: true,
                data: vehicle
            });
        } catch (error) {
            console.error('Error adding vehicle:', error);
            res.status(500).json({
                success: false,
                message: 'Error adding vehicle'
            });
        }
    }

    /**
     * Update vehicle
     */
    static async updateVehicle(req: Request, res: Response) {
        try {
            const vehicleId = parseInt(req.params.id);
            const vehicle = await AdminService.upsertVehicle({
                id: vehicleId,
                ...req.body
            });

            if (!vehicle) {
                return res.status(404).json({
                    success: false,
                    message: 'Vehicle not found'
                });
            }

            res.json({
                success: true,
                data: vehicle
            });
        } catch (error) {
            console.error('Error updating vehicle:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating vehicle'
            });
        }
    }

    /**
     * Delete vehicle
     */
    static async deleteVehicle(req: Request, res: Response) {
        try {
            const vehicleId = parseInt(req.params.id);
            await AdminService.deleteVehicle(vehicleId);
            
            res.json({
                success: true,
                message: 'Vehicle deleted successfully'
            });
        } catch (error) {
            console.error('Error deleting vehicle:', error);
            res.status(500).json({
                success: false,
                message: 'Error deleting vehicle'
            });
        }
    }

    /**
     * Get bookings with filters
     */
    static async getBookings(req: Request, res: Response) {
        try {
            const filters = {
                userId: req.query.userId ? parseInt(req.query.userId as string) : undefined,
                type: req.query.type as string,
                status: req.query.status as string,
                dateRange: req.query.startDate && req.query.endDate ? {
                    start: new Date(req.query.startDate as string),
                    end: new Date(req.query.endDate as string)
                } : undefined,
                page: parseInt(req.query.page as string) || 1,
                limit: parseInt(req.query.limit as string) || 10
            };

            const result = await AdminService.getBookings(filters);
            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            console.error('Error getting bookings:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching bookings'
            });
        }
    }

    /**
     * Update booking status
     */
    static async updateBookingStatus(req: Request, res: Response) {
        try {
            const bookingId = parseInt(req.params.id);
            const { status } = req.body;

            const booking = await AdminService.updateBookingStatus(bookingId, status);
            
            if (!booking) {
                return res.status(404).json({
                    success: false,
                    message: 'Booking not found'
                });
            }

            res.json({
                success: true,
                data: booking
            });
        } catch (error) {
            console.error('Error updating booking status:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating booking status'
            });
        }
    }

    /**
     * Get user activities
     */
    static async getUserActivities(req: Request, res: Response) {
        try {
            console.log('🔍 Fetching user activities');
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            
            const result = await UserActivityService.getRecentActivities(limit, page);
            console.log(`✅ Retrieved ${result.activities.length} user activities`);
            
            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            console.error('❌ Error getting user activities:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching user activities'
            });
        }
    }

    /**
     * Ban a user
     */
    static async banUser(req: Request, res: Response) {
        try {
            const userId = parseInt(req.params.id);
            const user = await AdminService.banUser(userId);
            
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                message: 'User banned successfully'
            });
        } catch (error) {
            console.error('Error banning user:', error);
            res.status(500).json({
                success: false,
                message: 'Error banning user'
            });
        }
    }

    /**
     * Delete a user
     */
    static async deleteUser(req: Request, res: Response) {
        try {
            const userId = parseInt(req.params.id);
            const success = await AdminService.deleteUser(userId);
            
            if (!success) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                message: 'User deleted successfully'
            });
        } catch (error) {
            console.error('Error deleting user:', error);
            res.status(500).json({
                success: false,
                message: 'Error deleting user'
            });
        }
    }

    static async getSystemSettings(req: Request, res: Response) {
        try {
            const settings = await AdminService.getSystemSettings();
            res.json({
                success: true,
                data: settings
            });
        } catch (error) {
            console.error('Error getting system settings:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching system settings'
            });
        }
    }

    static async updateSystemSettings(req: Request, res: Response) {
        try {
            const settings = req.body;
            await AdminService.updateSystemSettings(settings);
            res.json({
                success: true,
                message: 'System settings updated successfully'
            });
        } catch (error) {
            console.error('Error updating system settings:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating system settings'
            });
        }
    }

    /**
     * Get user's location (admin only)
     */
    static async getUserLocation(req: Request, res: Response) {
        try {
            const userId = parseInt(req.params.id);
            const location = await LocationService.getLocation(userId);

            if (!location) {
                return res.status(404).json({
                    success: false,
                    message: 'Location not found'
                });
            }

            res.json({
                success: true,
                data: location
            });
        } catch (error) {
            console.error('Error getting user location:', error);
            res.status(500).json({
                success: false,
                message: 'Error getting user location'
            });
        }
    }
} 