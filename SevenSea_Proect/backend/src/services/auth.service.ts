import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';
import { User } from '../entities/User';
import { AppDataSource } from '../config/database';
import { env } from '../config/env';
import jwt from 'jsonwebtoken';

// Initialize Google OAuth client
const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export class AuthService {
    /**
     * Verify Google OAuth token and return or create user
     */
    static async verifyGoogleToken(token: string): Promise<User> {
        try {
            // Get user info from Google API
            const response = await axios.get(
                'https://www.googleapis.com/oauth2/v3/userinfo',
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            
            const { email, name, sub: googleId, picture } = response.data;
            
            if (!email) {
                throw new Error('Email not provided by Google');
            }
            
            // Check if user exists with this email
            const userRepository = AppDataSource.getRepository(User);
            let user = await userRepository.findOne({ where: { email } });
            
            if (user) {
                // If user exists but doesn't have googleId, update it
                if (!user.googleId) {
                    user.googleId = googleId;
                    user.socialProvider = 'google';
                    if (!user.profileImage && picture) {
                        user.profileImage = picture;
                    }
                    await userRepository.save(user);
                }
            } else {
                // Create new user
                user = userRepository.create({
                    email,
                    name: name || email.split('@')[0],
                    googleId,
                    socialProvider: 'google',
                    profileImage: picture,
                    isVerified: true // Auto-verify social users
                });
                
                await userRepository.save(user);
                console.log('✅ User created via Google OAuth:', email);
            }
            
            return user;
        } catch (error) {
            console.error('❌ Google token verification error:', error);
            throw new Error('Invalid Google token');
        }
    }
    
    /**
     * Generate JWT token for authenticated user
     */
    static generateToken(user: User): string {
        return jwt.sign(
            { id: user.id },
            env.JWT_SECRET,
            { expiresIn: env.JWT_EXPIRES_IN as any }
        );
    }
} 