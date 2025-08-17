import { Request, Response, NextFunction } from 'express';
import { User } from '../entities/User';
import { AdminService } from '../services/admin.service';

export const adminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req.user as User;
        console.log(`🔍 Checking admin privileges for user ID: ${user?.id}`);
        
        if (!user) {
            console.log('❌ No user object found in request');
            return res.status(401).json({ 
                success: false,
                message: 'Authentication required' 
            });
        }
        
        if (!user.isAdmin) {
            console.log(`❌ User ${user.email} attempted to access admin route without privileges`);
            return res.status(403).json({ 
                success: false,
                message: 'Admin access required' 
            });
        }

        console.log(`✅ Admin access verified for ${user.email}`);

        // Check if this request has already been logged to avoid duplicate logs
        // @ts-ignore - add custom property to request object
        if (!req.adminActionLogged) {
            try {
                await AdminService.logAdminAction(
                    user.id,
                    `${req.method} ${req.path}`,
                    {
                        body: req.body,
                        query: req.query,
                        params: req.params
                    },
                    req.ip,
                    req.headers['user-agent']
                );
                // @ts-ignore - mark request as logged
                req.adminActionLogged = true;
                console.log(`📝 Admin action logged: ${req.method} ${req.path}`);
            } catch (logError) {
                // Just log the error but don't block the request
                console.error('❌ Failed to log admin action:', logError);
            }
        }

        next();
    } catch (error) {
        console.error('❌ Admin middleware error:', error);
        res.status(500).json({ 
            success: false,
            message: 'Internal server error' 
        });
    }
}; 