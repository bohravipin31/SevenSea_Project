import { PaymentMethod as StripePaymentMethod } from '@stripe/stripe-js';

export interface StripePaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  currency: string;
  status: string;
}

export interface StripePaymentSession {
  id: string;
  paymentIntentId: string;
  clientSecret: string;
  expiresAt: string;
  customer?: {
    name: string;
    email: string;
    phone?: string;
    address?: {
      country: string;
    }
  }
}

export interface StripeError {
  type: string;
  code?: string;
  message: string;
  decline_code?: string;
  param?: string;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  country: string;
}

export interface StripePaymentRequest {
  paymentMethodType: 'card' | 'upi' | 'razorpay';
  amount: number;
  currency: string;
  customerDetails: CustomerDetails;
  bookingDetails: any;
}

export interface StripePaymentResponse {
  success: boolean;
  paymentIntentId?: string;
  clientSecret?: string;
  error?: StripeError;
  status?: string;
}

export type PaymentProvider = 'stripe' | 'razorpay' | 'mock'; 