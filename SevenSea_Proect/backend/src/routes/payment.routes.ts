import { Router } from 'express';
import { 
  createPaymentSession,
  handleStripeWebhook,
  getPaymentStatus
} from '../controllers/payment.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

/**
 * @route   POST /api/payments/create-session
 * @desc    Create a payment session (for Stripe)
 * @access  Private
 */
router.post('/create-session', authMiddleware, createPaymentSession);

/**
 * @route   POST /api/payments/webhook
 * @desc    Handle Stripe webhook
 * @access  Private
 */
router.post('/webhook', handleStripeWebhook);

/**
 * @route   GET /api/payments/status/:sessionId
 * @desc    Get payment status
 * @access  Private
 */
router.get('/status/:sessionId', authMiddleware, getPaymentStatus);

export default router; 