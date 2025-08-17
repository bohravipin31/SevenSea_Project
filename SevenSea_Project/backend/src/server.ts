import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import session from 'express-session';
import passport from 'passport';
import { env } from './config/env';
import { errorHandler } from './middleware/error.middleware';
import { logger } from './middleware/logger.middleware';
import { locationTrackingMiddleware } from './middleware/location.middleware';
import userRoutes from './routes/user.routes';
import paymentRoutes from './routes/payment.routes';
import adminRoutes from './routes/admin.routes';
import translationRoutes from './routes/translation.routes';
import { AppDataSource } from './config/database';
import { configurePassport } from './config/passport';

const app = express();

// Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://js.stripe.com"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https://www.googleapis.com", "https://api.stripe.com"],
        },
    },
}));
app.use(cors({
    origin: env.FRONTEND_URL,
    credentials: true
}));

// Add raw body buffer for webhook verification
app.use('/api/payments/webhook', 
  express.raw({ type: 'application/json' }), 
  (req, res, next) => {
    if (req.originalUrl === '/api/payments/webhook') {
      let data = '';
      req.setEncoding('utf8');
      req.on('data', (chunk) => {
        data += chunk;
      });
      req.on('end', () => {
        req.rawBody = Buffer.from(data);
        next();
      });
    } else {
      next();
    }
  }
);

// Parse JSON for all other routes
app.use((req, res, next) => {
  if (req.originalUrl === '/api/payments/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

app.use(express.urlencoded({ extended: true }));
app.use(logger(env.NODE_ENV));

// Session configuration
app.use(session({
    secret: env.JWT_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());
configurePassport();

// Apply location tracking middleware globally (after authentication)
app.use(locationTrackingMiddleware);

// Routes
app.use('/api/users', userRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/translate', translationRoutes);

// Error handling
app.use(errorHandler);

// Start server
const startServer = async () => {
    try {
        await AppDataSource.initialize();
        console.log('✅ Database connected successfully');

        app.listen(env.PORT, () => {
            console.log(`🚀 Server running on port ${env.PORT}`);
            console.log(`🌍 Environment: ${env.NODE_ENV}`);
        });
    } catch (error) {
        console.error('❌ Error starting server:', error);
        process.exit(1);
    }
};

startServer(); 