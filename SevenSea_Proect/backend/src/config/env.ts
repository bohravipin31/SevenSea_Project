import { config } from 'dotenv';
import { z } from 'zod';

// Load environment variables from .env file
config();

// Define environment schema
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().default('3000'),
    
    // Database Configuration
    DB_HOST: z.string().default('localhost'),
    DB_PORT: z.string().default('5432'),
    DB_NAME: z.string(),
    DB_USER: z.string(),
    DB_PASSWORD: z.string(),
    
    // JWT Configuration
    JWT_SECRET: z.string(),
    JWT_EXPIRES_IN: z.string().default('1d'),
    
    // Server Configuration
    FRONTEND_URL: z.string().default('http://localhost:5173'),
    
    // OAuth Configuration
    GOOGLE_CLIENT_ID: z.string().optional(),
    // New admin configurations
    ADMIN_IDS: z.string(),
    ADMIN_PASSWORDS: z.string(),
});

// Validate environment variables
const validateEnv = () => {
    try {
        return envSchema.parse(process.env);
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error('❌ Invalid environment variables:', error.errors);
            process.exit(1);
        }
        throw error;
    }
};

export const env = validateEnv()!; 