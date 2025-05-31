import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { env } from '../config/env';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('🔍 Checking authorization token');
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            console.log('❌ No token provided');
            return res.status(401).json({ 
                success: false,
                message: 'No token, authorization denied' 
            });
        }

        try {
            const decoded = jwt.verify(token, env.JWT_SECRET) as { id: number };
            const userRepository = AppDataSource.getRepository(User);
            console.log(`🔄 Verifying user id: ${decoded.id}`);
            
            const user = await userRepository.findOne({ where: { id: decoded.id } });

            if (!user) {
                console.log(`❌ User not found for id: ${decoded.id}`);
                return res.status(401).json({ 
                    success: false,
                    message: 'User not found' 
                });
            }

            if (user.status === 'banned') {
                console.log(`❌ Banned user attempted to access: ${user.email}`);
                return res.status(403).json({
                    success: false,
                    message: 'Your account has been banned'
                });
            }

            console.log(`✅ User authenticated: ${user.email} (isAdmin: ${user.isAdmin})`);
            req.user = user;
            next();
        } catch (jwtError) {
            console.error('❌ JWT verification failed:', jwtError);
            return res.status(401).json({ 
                success: false,
                message: 'Token is not valid' 
            });
        }
    } catch (error) {
        console.error('❌ Auth middleware error:', error);
        res.status(500).json({ 
            success: false,
            message: 'Internal server error during authentication' 
        });
    }
}; 