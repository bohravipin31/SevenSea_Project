import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Payment } from '../entities/Payment';
import { Booking } from '../entities/Booking';
import { User } from '../entities/User';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import { Buffer } from 'buffer';
import { logger } from '../utils/logger';
import { AppDataSource } from '../config/database';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// Load environment variables
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-03-31.basil' as const
});

// This would be replaced with actual Stripe/Razorpay implementation
// For now, we'll create mock implementations
const createMockPaymentIntent = async (amount: number, currency: string) => {
  // In a real implementation, this would call Stripe's API
  return {
    id: `pi_${uuidv4().replace(/-/g, '')}`,
    client_secret: `pi_${uuidv4().replace(/-/g, '')}_secret_${uuidv4().substring(0, 12)}`,
    amount,
    currency
  };
};

// Update the verifyStripeSignature function
const verifyStripeSignature = (rawBody: Buffer, signature: string | undefined, webhookSecret: string): Stripe.Event => {
  try {
    if (!signature) throw new Error('No signature provided');
    return stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err: any) {
    logger.error(`Webhook signature verification failed: ${err.message}`);
    throw new Error(`Webhook Error: ${err.message}`);
  }
};

/**
 * Create a payment intent (primarily for Stripe)
 * @route POST /api/payments/create-intent
 */
export const createPaymentIntent = async (req: Request, res: Response) => {
  try {
    const { amount, currency = 'inr', bookingId } = req.body;

    if (!amount || amount <= 0) {
      logger.error('Invalid amount provided for payment intent creation');
      return res.status(400).json({ success: false, message: 'Valid amount is required' });
    }

    if (!req.user) {
      logger.error('Unauthorized attempt to create payment intent');
      return res.status(401).json({ success: false, message: 'User authentication required' });
    }

    // Verify booking exists and belongs to the user
    // const bookingRepo = getRepository(Booking);
    // const booking = await bookingRepo.findOne({ 
    //   where: { id: bookingId, user: { id: req.user.id } }
    // });
    
    // if (!booking) {
    //   return res.status(404).json({ success: false, message: 'Booking not found' });
    // }

    // Create a payment intent
    const paymentIntent = await createMockPaymentIntent(amount, currency);
    const expiryTime = new Date();
    expiryTime.setMinutes(expiryTime.getMinutes() + 30); // 30 minutes expiry

    // Save the pending payment in DB
    const paymentRepo = AppDataSource.getRepository(Payment);
    const payment = paymentRepo.create({
      user: req.user,
      // booking,
      amount,
      currency,
      status: 'pending',
      paymentMethod: 'pending',
      transactionId: paymentIntent.id,
      metadata: { clientSecret: paymentIntent.client_secret },
      expiresAt: expiryTime,
      paymentIntentStatus: {
        status: 'created',
        lastUpdated: new Date(),
        attempts: 0,
        logs: [{
          timestamp: new Date(),
          status: 'created',
          message: 'Payment intent created'
        }]
      }
    });

    await paymentRepo.save(payment);
    logger.info(`Payment intent created: ${payment.id}`);

    return res.status(200).json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
        paymentId: payment.id,
        expiresAt: expiryTime
      }
    });
  } catch (error: any) {
    logger.error('Error creating payment intent:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while creating payment intent'
    });
  }
};

/**
 * Process a payment
 * @route POST /api/payments/process
 */
export const processPayment = async (req: Request, res: Response) => {
  try {
    const { 
      paymentMethodId, 
      paymentId, 
      paymentMethod, // 'card', 'upi', 'paypal', etc.
      paymentDetails 
    } = req.body;

    if (!paymentId) {
      return res.status(400).json({ success: false, message: 'Payment ID is required' });
    }

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User authentication required' });
    }

    // Retrieve the payment from the database
    const paymentRepo = AppDataSource.getRepository(Payment);
    const payment = await paymentRepo.findOne({ where: { id: paymentId } });

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (payment.status !== 'pending') {
      return res.status(400).json({ 
        success: false, 
        message: `Payment already ${payment.status}` 
      });
    }

    // Simulate a successful payment
    const success = Math.random() > 0.1; // 90% success rate for demo

    if (success) {
      // Update payment record
      payment.status = 'completed';
      payment.paymentMethod = paymentMethod;
      payment.transactionId = `tr_${uuidv4().replace(/-/g, '')}`;
      payment.metadata = {
        ...payment.metadata,
        paymentDetails,
        confirmedAt: new Date().toISOString()
      };

      await paymentRepo.save(payment);

      // TODO: Update booking status to confirmed

      return res.status(200).json({
        success: true,
        data: {
          paymentId: payment.id,
          status: payment.status,
          receiptUrl: `/api/payments/receipt/${payment.id}`
        }
      });
    } else {
      // Handle failed payment
      payment.status = 'failed';
      payment.metadata = {
        ...payment.metadata,
        failureReason: 'Payment processing failed',
        failedAt: new Date().toISOString()
      };

      await paymentRepo.save(payment);

      return res.status(400).json({
        success: false,
        message: 'Payment processing failed',
        data: { 
          paymentId: payment.id,
          status: payment.status
        }
      });
    }
  } catch (error) {
    console.error('Error processing payment:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing payment'
    });
  }
};

/**
 * Get payment status
 * @route GET /api/payments/status/:id
 */
export const getPaymentStatus = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const paymentRepo = AppDataSource.getRepository(Payment);
    
    const payment = await paymentRepo.findOne({ where: { sessionId } });
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({
      status: payment.status,
      amount: payment.amount,
      currency: payment.currency,
      transactionId: payment.transactionId,
    });
  } catch (error) {
    console.error('Error getting payment status:', error);
    res.status(500).json({ error: 'Error getting payment status' });
  }
};

/**
 * Get payment receipt
 * @route GET /api/payments/receipt/:id
 */
export const getPaymentReceipt = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User authentication required' });
    }

    const userId = (req.user as any).id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'User ID required' });
    }

    const paymentRepo = AppDataSource.getRepository(Payment);
    const payment = await paymentRepo.findOne({ 
      where: { id: parseInt(id), user: { id: userId } },
      relations: ['booking', 'user']
    });

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({ 
        success: false, 
        message: 'Receipt is only available for completed payments' 
      });
    }

    // Generate receipt data
    const receiptData = {
      receiptNumber: `R-${payment.id.toString().padStart(8, '0')}`,
      transactionId: payment.transactionId,
      date: payment.updatedAt,
      customerName: payment.user?.name || 'Customer',
      customerEmail: payment.user?.email || 'customer@example.com',
      amount: payment.amount,
      currency: payment.currency,
      paymentMethod: payment.paymentMethod,
      tax: Number((payment.amount * 0.18).toFixed(2)),
      total: Number((payment.amount * 1.18).toFixed(2)),
      companyDetails: {
        name: 'SevenSea Travel',
        address: '123 Ocean View, Mumbai, India',
        email: 'support@sevensea.com',
        website: 'www.sevensea.com',
        taxId: 'GST123456789',
        phone: '+91 1234567890'
      }
    };

    return res.status(200).json({
      success: true,
      data: receiptData
    });
  } catch (error) {
    console.error('Error generating receipt:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while generating receipt'
    });
  }
};

/**
 * Handle payment provider webhooks
 * @route POST /api/payments/webhooks
 */
export const handleWebhook = async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would validate the webhook signature
    // const signature = req.headers['stripe-signature'] || req.headers['x-razorpay-signature'];
    
    // For now, just acknowledge receipt
    console.log('Received webhook:', req.body);
    
    // Return 200 to acknowledge receipt
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error handling webhook:', error);
    return res.status(400).json({ received: false });
  }
};

// Create payment session
export const createPaymentSession = async (req: Request, res: Response) => {
  try {
    console.log('Create session request body:', req.body);
    const { amount, currency = 'usd', customerDetails, bookingDetails } = req.body;
    
    // Log customer details and booking details
    console.log('Customer details:', customerDetails);
    console.log('Booking details:', bookingDetails);
    
    // Create Stripe session with correct parameters
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: currency,
          product_data: {
            name: bookingDetails?.title || 'Booking',
          },
          unit_amount: Math.round(amount * 100), // Convert to cents and ensure it's an integer
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/booking-confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/checkout`,
      metadata: {
        bookingId: bookingDetails?.id,
        bookingType: bookingDetails?.type
      },
    });

    console.log('Stripe session created:', session.id);

    // Create payment record with default paymentMethod
    const paymentRepo = AppDataSource.getRepository(Payment);
    const payment = paymentRepo.create({
      amount,
      currency,
      status: 'pending',
      paymentMethod: 'stripe', // Add this default value
      sessionId: session.id,
      metadata: {
        sessionId: session.id,
        bookingDetails,
        customerDetails
      }
    });

    await paymentRepo.save(payment);
    console.log('Payment record created:', payment.id);

    // Return a properly formatted response
    res.json({
      id: session.id,
      paymentIntentId: session.payment_intent,
      clientSecret: session.client_secret,
      expiresAt: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
      customer: customerDetails
    });
  } catch (error) {
    console.error('Error creating payment session:', error);
    res.status(500).json({ error: 'Error creating payment session' });
  }
};

// Update the webhook handler
export const handleStripeWebhook = async (req: Request, res: Response) => {
  try {
    const sig = req.headers['stripe-signature'] as string | undefined;
    const rawBody = req.body;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    // Verify webhook signature
    const event = verifyStripeSignature(rawBody, sig, webhookSecret);
    const paymentRepo = AppDataSource.getRepository(Payment);

    // Handle different event types
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const payment = await paymentRepo.findOne({ where: { sessionId: paymentIntent.id } });
      
      if (payment) {
        payment.status = 'completed';
        payment.lastProcessedAt = new Date();
        payment.paymentIntentStatus = {
          ...payment.paymentIntentStatus,
          status: 'succeeded',
          lastUpdated: new Date(),
          logs: [
            ...(payment.paymentIntentStatus?.logs || []),
            {
              timestamp: new Date(),
              status: 'succeeded',
              message: 'Payment completed successfully'
            }
          ]
        };
        await paymentRepo.save(payment);
        logger.info(`Payment ${payment.id} completed successfully`);
      }
    }
    else if (event.type === 'payment_intent.payment_failed') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const payment = await paymentRepo.findOne({ where: { sessionId: paymentIntent.id } });
      
      if (payment) {
        payment.status = 'failed';
        payment.lastProcessedAt = new Date();
        payment.errorMessage = paymentIntent.last_payment_error?.message || 'Payment failed';
        payment.paymentIntentStatus = {
          ...payment.paymentIntentStatus,
          status: 'failed',
          lastUpdated: new Date(),
          attempts: (payment.paymentIntentStatus?.attempts || 0) + 1,
          logs: [
            ...(payment.paymentIntentStatus?.logs || []),
            {
              timestamp: new Date(),
              status: 'failed',
              message: payment.errorMessage
            }
          ]
        };
        await paymentRepo.save(payment);
        logger.error(`Payment ${payment.id} failed: ${payment.errorMessage}`);
      }
    }
    else if (event.type === 'payment_intent.canceled') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const payment = await paymentRepo.findOne({ where: { sessionId: paymentIntent.id } });
      
      if (payment) {
        payment.status = 'expired';
        payment.lastProcessedAt = new Date();
        payment.paymentIntentStatus = {
          ...payment.paymentIntentStatus,
          status: 'expired',
          lastUpdated: new Date(),
          logs: [
            ...(payment.paymentIntentStatus?.logs || []),
            {
              timestamp: new Date(),
              status: 'expired',
              message: 'Payment session expired'
            }
          ]
        };
        await paymentRepo.save(payment);
        logger.info(`Payment ${payment.id} expired`);
      }
    }

    res.json({ received: true });
  } catch (error: any) {
    logger.error('Webhook processing error:', error);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }
}; 
