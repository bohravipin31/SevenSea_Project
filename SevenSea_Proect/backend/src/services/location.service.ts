import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { UserActivityService } from './userActivity.service';

export class LocationService {
    /**
     * Update user's location
     */
    static async updateLocation(
        userId: number, 
        latitude: number, 
        longitude: number, 
        ipAddress?: string | null
    ): Promise<boolean> {
        try {
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ where: { id: userId } });

            if (!user) {
                throw new Error('User not found');
            }

            // Update location
            user.latitude = latitude;
            user.longitude = longitude;
            user.lastLocationUpdate = new Date();
            user.isOnline = true;

            await userRepository.save(user);

            // Log location update activity
            await UserActivityService.logActivity(
                userId,
                'Location Updated',
                { latitude, longitude },
                ipAddress || 'unknown'
            );

            return true;
        } catch (error) {
            console.error('Error updating location:', error);
            return false;
        }
    }

    /**
     * Get user's current location
     */
    static async getLocation(userId: number): Promise<{ latitude: number; longitude: number; lastUpdate: Date } | null> {
        try {
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ 
                where: { id: userId },
                select: ['latitude', 'longitude', 'lastLocationUpdate']
            });

            if (!user || !user.latitude || !user.longitude) {
                return null;
            }

            return {
                latitude: user.latitude,
                longitude: user.longitude,
                lastUpdate: user.lastLocationUpdate || new Date()
            };
        } catch (error) {
            console.error('Error getting location:', error);
            return null;
        }
    }

    /**
     * Set user's online status
     */
    static async setOnlineStatus(userId: number, isOnline: boolean): Promise<boolean> {
        try {
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ where: { id: userId } });

            if (!user) {
                throw new Error('User not found');
            }

            user.isOnline = isOnline;
            await userRepository.save(user);

            return true;
        } catch (error) {
            console.error('Error setting online status:', error);
            return false;
        }
    }

    /**
     * Enable/disable location tracking for a user
     */
    static async setLocationTracking(userId: number, enabled: boolean): Promise<boolean> {
        try {
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ where: { id: userId } });

            if (!user) {
                throw new Error('User not found');
            }

            user.locationTrackingEnabled = enabled;
            await userRepository.save(user);

            return true;
        } catch (error) {
            console.error('Error setting location tracking:', error);
            return false;
        }
    }
} 