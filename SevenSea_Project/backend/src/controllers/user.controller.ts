import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../config/database';
import { User } from '../entities/User';
import { validate } from 'class-validator';
import { AuthService } from '../services/auth.service';
import { UserActivityService } from '../services/userActivity.service';
import { LocationService } from '../services/location.service';

export class UserController {
    static async register(req: Request, res: Response) {
        try {
            console.log('🔍 Register endpoint called with data:', {
                email: req.body.email,
                name: req.body.name,
                // Don't log the password
                hasPhone: !!req.body.phone,
                hasAddress: !!req.body.address
            });
            
            const { email, password, name, phone, address } = req.body;
            
            // Validation
            if (!email || !password || !name) {
                console.log('❌ Registration validation failed: Missing required fields');
                return res.status(400).json({ message: 'Email, password and name are required' });
            }

            // Check if user already exists
            const userRepository = AppDataSource.getRepository(User);
            const existingUser = await userRepository.findOne({ where: { email } });
            if (existingUser) {
                console.log('❌ Registration failed: User with email already exists', email);
                return res.status(400).json({ message: 'User already exists' });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Create new user
            const user = userRepository.create({
                email,
                password: hashedPassword,
                name,
                phone,
                address,
            });

            // Validate user
            const errors = await validate(user);
            if (errors.length > 0) {
                console.log('❌ Registration validation errors:', JSON.stringify(errors));
                return res.status(400).json({ errors });
            }

            // Save user
            await userRepository.save(user);
            console.log('✅ User registered successfully:', email);

            // Generate JWT
            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET || 'default_secret_key',
                { expiresIn: '1d' }
            );

            // Log user registration activity
            await UserActivityService.logActivity(
                user.id,
                'User Registered',
                { name: user.name, email: user.email },
                req.ip
            );

            res.status(201).json({
                message: 'User registered successfully',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    phone: user.phone,
                    address: user.address,
                },
            });
        } catch (error) {
            console.error('❌ Registration error:', error);
            res.status(500).json({ message: 'Error registering user', error });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            // Find user
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ where: { email } });
            if (!user) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            // Check password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET || 'default_secret_key',
                { expiresIn: '1d' }
            );

            // Log user login activity
            await UserActivityService.logActivity(
                user.id,
                'User Logged In',
                { email: user.email },
                req.ip
            );

            res.json({
                message: 'Logged in successfully',
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                },
            });
        } catch (error) {
            res.status(500).json({ message: 'Error logging in', error });
        }
    }

    static async getProfile(req: Request, res: Response) {
        try {
            const user = req.user as User;
            res.json({
                id: user.id,
                email: user.email,
                name: user.name,
                phone: user.phone,
                address: user.address,
            });
        } catch (error) {
            res.status(500).json({ message: 'Error fetching profile', error });
        }
    }
    
    /**
     * Google OAuth authentication
     */
    static async googleAuth(req: Request, res: Response) {
        try {
            const { token } = req.body;
            
            if (!token) {
                return res.status(400).json({ message: 'Token is required' });
            }
            
            // Verify the token and get or create user
            const user = await AuthService.verifyGoogleToken(token);
            
            // Generate JWT for our application
            const appToken = AuthService.generateToken(user);
            
            // Log social login activity
            await UserActivityService.logActivity(
                user.id,
                'User Logged In via Google',
                { email: user.email },
                req.ip
            );
            
            res.json({
                message: 'Google authentication successful',
                token: appToken,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    profileImage: user.profileImage,
                }
            });
        } catch (error) {
            console.error('❌ Google auth error:', error);
            res.status(401).json({ 
                message: error instanceof Error ? error.message : 'Google authentication failed' 
            });
        }
    }

    /**
     * Update user's location
     */
    static async updateLocation(req: Request, res: Response) {
        try {
            const user = req.user as User;
            const { latitude, longitude } = req.body;

            if (!latitude || !longitude) {
                return res.status(400).json({ message: 'Latitude and longitude are required' });
            }

            const success = await LocationService.updateLocation(
                user.id,
                parseFloat(latitude),
                parseFloat(longitude),
                req.ip
            );

            if (!success) {
                return res.status(500).json({ message: 'Error updating location' });
            }

            res.json({
                message: 'Location updated successfully',
                location: { latitude, longitude }
            });
        } catch (error) {
            console.error('Error updating location:', error);
            res.status(500).json({ message: 'Error updating location' });
        }
    }

    /**
     * Get user's current location
     */
    static async getLocation(req: Request, res: Response) {
        try {
            const user = req.user as User;
            const location = await LocationService.getLocation(user.id);

            if (!location) {
                return res.status(404).json({ message: 'Location not found' });
            }

            res.json({
                success: true,
                data: location
            });
        } catch (error) {
            console.error('Error getting location:', error);
            res.status(500).json({ message: 'Error getting location' });
        }
    }

    /**
     * Enable/disable location tracking
     */
    static async setLocationTracking(req: Request, res: Response) {
        try {
            const user = req.user as User;
            const { enabled } = req.body;

            if (typeof enabled !== 'boolean') {
                return res.status(400).json({ message: 'Enabled must be a boolean' });
            }

            const success = await LocationService.setLocationTracking(user.id, enabled);

            if (!success) {
                return res.status(500).json({ message: 'Error updating location tracking' });
            }

            res.json({
                message: `Location tracking ${enabled ? 'enabled' : 'disabled'} successfully`
            });
        } catch (error) {
            console.error('Error setting location tracking:', error);
            res.status(500).json({ message: 'Error setting location tracking' });
        }
    }
} 