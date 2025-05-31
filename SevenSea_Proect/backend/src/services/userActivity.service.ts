import { AppDataSource } from '../config/database';
import { UserActivity } from '../entities/UserActivity';
import { User } from '../entities/User';

export class UserActivityService {
    /**
     * Log a user activity
     */
    static async logActivity(
        userId: number,
        action: string,
        details: any = null,
        ipAddress: string | null = null
    ): Promise<UserActivity | null> {
        try {
            console.log(`📝 Logging user activity: ${action} for user ${userId}`);
            
            const activityRepo = AppDataSource.getRepository(UserActivity);
            const activity = new UserActivity();
            activity.userId = userId;
            activity.action = action;
            activity.details = details;
            activity.ipAddress = ipAddress || null;
            
            return await activityRepo.save(activity);
        } catch (error) {
            console.error('❌ Error logging user activity:', error);
            // Don't throw - we don't want to break the main flow if logging fails
            return null;
        }
    }

    /**
     * Get recent user activities with pagination
     */
    static async getRecentActivities(limit: number = 10, page: number = 1): Promise<{
        activities: UserActivity[];
        pagination: {
            total: number;
            page: number;
            limit: number;
            pages: number;
        };
    }> {
        const activityRepo = AppDataSource.getRepository(UserActivity);
        const totalCount = await activityRepo.count();
        
        const activities = await activityRepo.find({
            relations: ['user'],
            order: {
                createdAt: 'DESC'
            },
            skip: (page - 1) * limit,
            take: limit
        });
        
        return {
            activities,
            pagination: {
                total: totalCount,
                page,
                limit,
                pages: Math.ceil(totalCount / limit)
            }
        };
    }
} 