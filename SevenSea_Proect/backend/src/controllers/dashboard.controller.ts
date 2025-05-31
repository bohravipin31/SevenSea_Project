import { Request, Response } from 'express';
import { DashboardService } from '../services/dashboard.service';
import bcrypt from 'bcrypt';
import { User } from '../entities/User';
import { UserActivityService } from '../services/userActivity.service';

export class DashboardController {
    /**
     * Get user's dashboard summary
     */
    static async getDashboardSummary(req: Request, res: Response) {
        try {
            const userId = (req.user as User).id;
            const summary = await DashboardService.getDashboardSummary(userId);
            
            res.json({
                success: true,
                data: summary
            });
        } catch (error) {
            console.error('Error fetching dashboard summary:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching dashboard summary'
            });
        }
    }

    /**
     * Get user's bookings
     */
    static async getUserBookings(req: Request, res: Response) {
        try {
            const userId = (req.user as User).id;
            const bookings = await DashboardService.getUserBookings(userId);
            
            res.json({
                success: true,
                data: bookings
            });
        } catch (error) {
            console.error('Error fetching user bookings:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching bookings'
            });
        }
    }

    /**
     * Update user profile
     */
    static async updateProfile(req: Request, res: Response) {
        try {
            const userId = (req.user as User).id;
            const updatedUser = await DashboardService.updateUserProfile(userId, req.body);
            
            if (!updatedUser) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            // Log profile update activity
            await UserActivityService.logActivity(
                userId,
                'Profile Updated',
                {
                    name: updatedUser.name,
                    phone: updatedUser.phone,
                    address: updatedUser.address
                },
                req.ip
            );

            res.json({
                success: true,
                data: {
                    id: updatedUser.id,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    phone: updatedUser.phone,
                    address: updatedUser.address,
                    profileImage: updatedUser.profileImage
                }
            });
        } catch (error) {
            console.error('Error updating profile:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating profile'
            });
        }
    }

    /**
     * Update user password
     */
    static async updatePassword(req: Request, res: Response) {
        try {
            const user = req.user as User;
            const { currentPassword, newPassword } = req.body;

            // Verify current password
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                return res.status(400).json({
                    success: false,
                    message: 'Current password is incorrect'
                });
            }

            // Hash new password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newPassword, salt);

            // Update password
            await DashboardService.updatePassword(user, currentPassword, hashedPassword);

            // Log password change activity
            await UserActivityService.logActivity(
                user.id,
                'Password Changed',
                { timestamp: new Date().toISOString() },
                req.ip
            );

            res.json({
                success: true,
                message: 'Password updated successfully'
            });
        } catch (error) {
            console.error('Error updating password:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating password'
            });
        }
    }
} 