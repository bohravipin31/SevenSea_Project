import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { AdminAuthController } from '../controllers/admin.auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { adminMiddleware } from '../middleware/admin.middleware';

const router = Router();

// Log all route registrations
console.log('🔧 Configuring admin routes mounted at /api/admin');

// Public admin routes (no auth required)
console.log('📋 Registering route: POST /auth/login');
router.post('/auth/login', AdminAuthController.login);

// Admin auth check route - only requires auth middleware
router.use(authMiddleware);
console.log('📋 Registering route: GET /profile');
router.get('/profile', AdminAuthController.getProfile);

// Protected routes - require both authentication and admin privileges
router.use(adminMiddleware);

// Dashboard routes
console.log('📋 Registering route: GET /dashboard/stats');
router.get('/dashboard/stats', AdminController.getDashboardStats);

// User management routes
console.log('📋 Registering route: GET /users');
router.get('/users', AdminController.getUsers);

console.log('📋 Registering route: POST /users/:id/ban');
router.post('/users/:id/ban', AdminController.banUser);

console.log('📋 Registering route: DELETE /users/:id');
router.delete('/users/:id', AdminController.deleteUser);

console.log('📋 Registering route: GET /users/:id/location');
router.get('/users/:id/location', AdminController.getUserLocation);

// Vehicle management routes
console.log('📋 Registering route: GET /vehicles');
router.get('/vehicles', AdminController.getVehicles);

console.log('📋 Registering route: POST /vehicles');
router.post('/vehicles', AdminController.addVehicle);

console.log('📋 Registering route: PUT /vehicles/:id');
router.put('/vehicles/:id', AdminController.updateVehicle);

console.log('📋 Registering route: DELETE /vehicles/:id');
router.delete('/vehicles/:id', AdminController.deleteVehicle);

// Booking management routes
console.log('📋 Registering route: GET /bookings');
router.get('/bookings', AdminController.getBookings);

console.log('📋 Registering route: PATCH /bookings/:id/status');
router.patch('/bookings/:id/status', AdminController.updateBookingStatus);

// Add the new route after other admin routes
console.log('📋 Registering route: GET /user-activities');
router.get('/user-activities', AdminController.getUserActivities);

// Admin settings routes
console.log('📋 Registering route: GET /settings');
router.get('/settings', AdminController.getSystemSettings);

console.log('📋 Registering route: PUT /settings');
router.put('/settings', AdminController.updateSystemSettings);

export default router; 