import { User } from '../entities/User';
import { Request } from 'express';

declare global {
    namespace Express {
        interface Request {
            user?: User;
            id: string;
            rawBody?: Buffer;
        }
    }
} 