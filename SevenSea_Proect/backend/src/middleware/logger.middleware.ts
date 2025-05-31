import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import { createWriteStream } from 'fs';
import { join } from 'path';

// Create a write stream for logging
const accessLogStream = createWriteStream(
    join(__dirname, '../../logs/access.log'),
    { flags: 'a' }
);

// Custom token for request ID
morgan.token('id', (req: Request) => req.id);

// Custom format for development
const devFormat = ':method :url :status :response-time ms - :res[content-length]';

// Custom format for production
const prodFormat = ':remote-addr - :id [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"';

export const logger = (env: string) => {
    if (env === 'production') {
        return morgan(prodFormat, {
            stream: accessLogStream,
            skip: (req: Request, res: Response) => res.statusCode < 400
        });
    }
    
    return morgan(devFormat, {
        skip: (req: Request, res: Response) => res.statusCode < 400
    });
};