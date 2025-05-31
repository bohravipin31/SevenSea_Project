import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { Vehicle } from '../entities/Vehicle';
import { Booking } from '../entities/Booking';
import { Payment } from '../entities/Payment';
import { AdminLog } from '../entities/AdminLog';
import { env } from '../config/env';
import { Between, Like } from 'typeorm';

export class AdminService {
    /**
     * Validate admin credentials
     */
    static async validateAdmin(email: string, password: string): Promise<boolean> {
        const adminIds = env.ADMIN_IDS.split(',');
        const adminPasswords = env.ADMIN_PASSWORDS.split(',');
        const index = adminIds.indexOf(email);
        
        if (index === -1) return false;
        return password === adminPasswords[index];
    }

    /**
     * Get dashboard statistics
     */
    static async getDashboardStats() {
        console.log('🔍 Starting to fetch dashboard statistics');
        const userRepo = AppDataSource.getRepository(User);
        const bookingRepo = AppDataSource.getRepository(Booking);
        const paymentRepo = AppDataSource.getRepository(Payment);
        const vehicleRepo = AppDataSource.getRepository(Vehicle);
        const adminLogRepo = AppDataSource.getRepository(AdminLog);

        try {
            console.log('🔄 Fetching basic stats');
            const [
                totalUsers,
                totalBookings,
                totalRevenue,
                activeBookings,
                totalVehicles
            ] = await Promise.all([
                userRepo.count({ where: { isAdmin: false } }),
                bookingRepo.count(),
                paymentRepo
                    .createQueryBuilder('payment')
                    .select('SUM(payment.amount)', 'total')
                    .where('payment.status = :status', { status: 'completed' })
                    .getRawOne(),
                bookingRepo.count({ where: { status: 'active' } }),
                vehicleRepo.count()
            ]);
            console.log('📊 Basic stats retrieved:', { totalUsers, totalBookings, totalRevenue, activeBookings, totalVehicles });

            // Get booking distribution by type
            console.log('🔄 Fetching booking distribution by type');
            const bookingsByType = await bookingRepo
                .createQueryBuilder('booking')
                .select('booking.type, COUNT(*) as count')
                .groupBy('booking.type')
                .getRawMany();
            console.log('📊 Booking distribution:', bookingsByType);

            // Get recent activities
            console.log('🔄 Fetching recent activities');
            const recentActivities = await adminLogRepo.find({
                order: { createdAt: 'DESC' },
                take: 10,
                relations: ['admin']
            });
            console.log(`📊 Recent activities: ${recentActivities.length} found`);

            const result = {
                totalUsers,
                totalBookings,
                totalRevenue: totalRevenue?.total || 0,
                activeBookings,
                totalVehicles,
                bookingsByType,
                recentActivities
            };
            
            console.log('✅ Dashboard stats compiled successfully');
            return result;
        } catch (error) {
            console.error('❌ Error fetching dashboard stats:', error);
            throw error;
        }
    }

    /**
     * Get users with filters
     */
    static async getUsers(filters: {
        search?: string;
        status?: 'active' | 'suspended' | 'banned' | 'all';
        sortBy?: string;
        page?: number;
        limit?: number;
    }) {
        const userRepo = AppDataSource.getRepository(User);
        const query = userRepo.createQueryBuilder('user')
            .where('user.isAdmin = :isAdmin', { isAdmin: false });

        if (filters.search) {
            query.andWhere('(user.name ILIKE :search OR user.email ILIKE :search)', {
                search: `%${filters.search}%`
            });
        }

        if (filters.status && filters.status !== 'all') {
            query.andWhere('user.status = :status', { status: filters.status });
        }

        const total = await query.getCount();
        
        if (filters.sortBy) {
            const [field, order] = filters.sortBy.split(':');
            query.orderBy(`user.${field}`, order.toUpperCase() as 'ASC' | 'DESC');
        } else {
            query.orderBy('user.createdAt', 'DESC');
        }

        const page = filters.page || 1;
        const limit = filters.limit || 10;
        query.skip((page - 1) * limit).take(limit);

        const users = await query.getMany();

        return {
            users,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        };
    }

    /**
     * Get vehicles with filters
     */
    static async getVehicles(filters: {
        type?: 'car' | 'bike';
        status?: string;
        search?: string;
        page?: number;
        limit?: number;
    }) {
        const vehicleRepo = AppDataSource.getRepository(Vehicle);
        const query = vehicleRepo.createQueryBuilder('vehicle');

        if (filters.type) {
            query.andWhere('vehicle.type = :type', { type: filters.type });
        }

        if (filters.status) {
            query.andWhere('vehicle.status = :status', { status: filters.status });
        }

        if (filters.search) {
            query.andWhere('(vehicle.name ILIKE :search OR vehicle.details->>.location ILIKE :search)', {
                search: `%${filters.search}%`
            });
        }

        const total = await query.getCount();

        const page = filters.page || 1;
        const limit = filters.limit || 10;
        query.skip((page - 1) * limit).take(limit);

        const vehicles = await query.getMany();

        return {
            vehicles,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        };
    }

    /**
     * Add or update vehicle
     */
    static async upsertVehicle(vehicleData: Partial<Vehicle> & { id?: number }) {
        const vehicleRepo = AppDataSource.getRepository(Vehicle);
        
        if (vehicleData.id) {
            await vehicleRepo.update(vehicleData.id, vehicleData);
            return await vehicleRepo.findOne({ where: { id: vehicleData.id } });
        }
        
        const vehicle = vehicleRepo.create(vehicleData);
        return await vehicleRepo.save(vehicle);
    }

    /**
     * Delete vehicle
     */
    static async deleteVehicle(id: number) {
        const vehicleRepo = AppDataSource.getRepository(Vehicle);
        return await vehicleRepo.delete(id);
    }

    /**
     * Get bookings with filters
     */
    static async getBookings(filters: {
        userId?: number;
        type?: string;
        status?: string;
        dateRange?: { start: Date; end: Date };
        page?: number;
        limit?: number;
    }) {
        const bookingRepo = AppDataSource.getRepository(Booking);
        const query = bookingRepo.createQueryBuilder('booking')
            .leftJoinAndSelect('booking.user', 'user')
            .leftJoinAndSelect('booking.payment', 'payment');

        if (filters.userId) {
            query.andWhere('booking.user.id = :userId', { userId: filters.userId });
        }

        if (filters.type) {
            query.andWhere('booking.type = :type', { type: filters.type });
        }

        if (filters.status) {
            query.andWhere('booking.status = :status', { status: filters.status });
        }

        if (filters.dateRange) {
            query.andWhere('booking.createdAt BETWEEN :start AND :end', {
                start: filters.dateRange.start,
                end: filters.dateRange.end
            });
        }

        const total = await query.getCount();

        const page = filters.page || 1;
        const limit = filters.limit || 10;
        query.skip((page - 1) * limit)
            .take(limit)
            .orderBy('booking.createdAt', 'DESC');

        const bookings = await query.getMany();

        return {
            bookings,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        };
    }

    /**
     * Update booking status
     */
    static async updateBookingStatus(bookingId: number, status: string) {
        const bookingRepo = AppDataSource.getRepository(Booking);
        await bookingRepo.update(bookingId, { status });
        return await bookingRepo.findOne({
            where: { id: bookingId },
            relations: ['user', 'payment']
        });
    }

    /**
     * Log admin action
     */
    static async logAdminAction(adminId: number, action: string, details: any, ipAddress?: string, userAgent?: string) {
        const logRepo = AppDataSource.getRepository(AdminLog);
        const log = logRepo.create({
            admin: { id: adminId },
            action,
            details,
            ipAddress,
            userAgent
        });
        return await logRepo.save(log);
    }

    /**
     * Ban a user
     */
    static async banUser(userId: number): Promise<User | null> {
        const userRepo = AppDataSource.getRepository(User);
        const user = await userRepo.findOne({ where: { id: userId } });
        
        if (!user) return null;
        
        user.status = 'banned';
        return await userRepo.save(user);
    }

    /**
     * Delete a user
     */
    static async deleteUser(userId: number): Promise<boolean> {
        const userRepo = AppDataSource.getRepository(User);
        const result = await userRepo.delete(userId);
        return result.affected ? result.affected > 0 : false;
    }

    static async getSystemSettings() {
        // In a real application, these would be stored in a database
        // For now, we'll return default values
        return {
            sessionTimeout: 30,
            paginationLimit: 10,
            statsRefreshInterval: 5,
            loggingLevel: 'info'
        };
    }

    static async updateSystemSettings(settings: any) {
        // In a real application, these would be stored in a database
        // For now, we'll just validate the settings
        const validSettings = {
            sessionTimeout: Number(settings.sessionTimeout),
            paginationLimit: Number(settings.paginationLimit),
            statsRefreshInterval: Number(settings.statsRefreshInterval),
            loggingLevel: settings.loggingLevel
        };

        // Validate the settings
        if (validSettings.sessionTimeout < 5 || validSettings.sessionTimeout > 120) {
            throw new Error('Session timeout must be between 5 and 120 minutes');
        }
        if (validSettings.paginationLimit < 5 || validSettings.paginationLimit > 100) {
            throw new Error('Pagination limit must be between 5 and 100');
        }
        if (validSettings.statsRefreshInterval < 1 || validSettings.statsRefreshInterval > 60) {
            throw new Error('Stats refresh interval must be between 1 and 60 minutes');
        }
        if (!['debug', 'info', 'warn', 'error'].includes(validSettings.loggingLevel)) {
            throw new Error('Invalid logging level');
        }

        // In a real application, we would save these settings to the database here
        return validSettings;
    }
} 