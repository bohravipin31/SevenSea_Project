import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { DashboardController } from '../controllers/dashboard.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Log all route registrations
console.log('🔧 Configuring user routes mounted at /api/users');

// Public routes
console.log('📋 Registering route: POST /register');
router.post('/register', UserController.register);

console.log('📋 Registering route: POST /login');
router.post('/login', UserController.login);

// Social authentication routes
console.log('📋 Registering route: POST /auth/google');
router.post('/auth/google', UserController.googleAuth);

// Protected routes
console.log('📋 Registering protected route: GET /profile');
router.get('/profile', authMiddleware, UserController.getProfile);

// Location routes
console.log('📋 Registering protected route: POST /location');
router.post('/location', authMiddleware, UserController.updateLocation);
console.log('📋 Registering protected route: GET /location');
router.get('/location', authMiddleware, UserController.getLocation);
console.log('📋 Registering protected route: POST /location/tracking');
router.post('/location/tracking', authMiddleware, UserController.setLocationTracking);

// Dashboard routes
console.log('📋 Registering protected route: GET /dashboard/summary');
router.get('/dashboard/summary', authMiddleware, DashboardController.getDashboardSummary);

console.log('📋 Registering protected route: GET /dashboard/bookings');
router.get('/dashboard/bookings', authMiddleware, DashboardController.getUserBookings);

console.log('📋 Registering protected route: PUT /profile/update');
router.put('/profile/update', authMiddleware, DashboardController.updateProfile);

console.log('📋 Registering protected route: PUT /profile/password');
router.put('/profile/password', authMiddleware, DashboardController.updatePassword);

export default router; 