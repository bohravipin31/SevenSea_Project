import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export class AdminAuthController {
    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide email and password'
                });
            }

            // Get admin credentials from env
            const adminEmails = env.ADMIN_IDS.split(',').map(id => id.trim());
            const adminPasswords = env.ADMIN_PASSWORDS.split(',').map(pwd => pwd.trim());

            // Check if the provided email is in the admin list
            const adminIndex = adminEmails.indexOf(email);
            if (adminIndex === -1) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid admin credentials'
                });
            }

            // Check if password matches
            if (password !== adminPasswords[adminIndex]) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid admin credentials'
                });
            }

            // Find or create admin user in database
            const userRepository = AppDataSource.getRepository(User);
            let user = await userRepository.findOne({ where: { email } });

            if (!user) {
                // Create new admin user
                user = userRepository.create({
                    email,
                    name: `Admin ${adminIndex + 1}`,
                    isAdmin: true,
                    isVerified: true,
                    adminId: `ADMIN_${adminIndex + 1}`
                });
                await userRepository.save(user);
            } else if (!user.isAdmin) {
                // Update existing user to be admin
                user.isAdmin = true;
                user.isVerified = true;
                user.adminId = `ADMIN_${adminIndex + 1}`;
                await userRepository.save(user);
            }

            // Generate JWT token
            const token = jwt.sign(
                { id: user.id, isAdmin: true },
                env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin
                }
            });
        } catch (error) {
            console.error('Admin login error:', error);
            res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }

    static async getProfile(req: Request, res: Response) {
        try {
            const user = req.user as User;
            
            if (!user?.isAdmin) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required'
                });
            }

            res.json({
                success: true,
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    adminId: user.adminId,
                    lastLogin: user.lastLogin?.toISOString() || new Date().toISOString()
                }
            });
        } catch (error) {
            console.error('Error getting admin profile:', error);
            res.status(500).json({
                success: false,
                message: 'Internal server error'
            });
        }
    }
} 