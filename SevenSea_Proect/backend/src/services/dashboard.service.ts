import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { Booking } from '../entities/Booking';
import { Payment } from '../entities/Payment';

export class DashboardService {
    /**
     * Get user's dashboard summary including total bookings, spending, etc.
     */
    static async getDashboardSummary(userId: number) {
        const bookingRepo = AppDataSource.getRepository(Booking);
        const paymentRepo = AppDataSource.getRepository(Payment);

        // Get total bookings count
        const totalBookings = await bookingRepo.count({
            where: { user: { id: userId } }
        });

        // Get bookings by status
        const bookingsByStatus = await bookingRepo
            .createQueryBuilder('booking')
            .select('booking.status, COUNT(*) as count')
            .where('booking.user.id = :userId', { userId })
            .groupBy('booking.status')
            .getRawMany();

        // Get bookings by type
        const bookingsByType = await bookingRepo
            .createQueryBuilder('booking')
            .select('booking.type, COUNT(*) as count')
            .where('booking.user.id = :userId', { userId })
            .groupBy('booking.type')
            .getRawMany();

        // Get total spending (from completed payments)
        const totalSpending = await paymentRepo
            .createQueryBuilder('payment')
            .select('SUM(payment.amount)', 'total')
            .where('payment.user.id = :userId', { userId })
            .andWhere('payment.status = :status', { status: 'completed' })
            .getRawOne();

        // Get recent bookings
        const recentBookings = await bookingRepo.find({
            where: { user: { id: userId } },
            order: { createdAt: 'DESC' },
            take: 5,
            relations: ['payment']
        });

        return {
            totalBookings,
            bookingsByStatus,
            bookingsByType,
            totalSpending: totalSpending?.total || 0,
            recentBookings
        };
    }

    /**
     * Get all bookings for a user
     */
    static async getUserBookings(userId: number) {
        const bookingRepo = AppDataSource.getRepository(Booking);
        
        return await bookingRepo.find({
            where: { user: { id: userId } },
            order: { createdAt: 'DESC' },
            relations: ['payment']
        });
    }

    /**
     * Update user profile
     */
    static async updateUserProfile(userId: number, updateData: Partial<User>) {
        const userRepo = AppDataSource.getRepository(User);
        
        // Ensure we're not updating sensitive fields
        const allowedUpdates = ['name', 'phone', 'address', 'profileImage'] as const;
        type AllowedFields = typeof allowedUpdates[number];
        
        const filteredData = Object.keys(updateData)
            .filter((key): key is AllowedFields => allowedUpdates.includes(key as AllowedFields))
            .reduce<Partial<User>>((obj, key) => {
                obj[key] = updateData[key];
                return obj;
            }, {});

        await userRepo.update(userId, filteredData);
        
        return await userRepo.findOne({ where: { id: userId } });
    }

    /**
     * Update user password
     */
    static async updatePassword(user: User, currentPassword: string, newPassword: string) {
        const userRepo = AppDataSource.getRepository(User);
        
        // Password validation and update will be handled in the controller
        user.password = newPassword;
        return await userRepo.save(user);
    }
} 