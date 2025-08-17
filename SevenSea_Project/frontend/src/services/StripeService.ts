import { loadStripe, Stripe, StripeElements, StripeError as StripeJsError } from '@stripe/stripe-js';
import axios from 'axios';
import { 
  StripePaymentIntent, 
  StripePaymentSession, 
  StripePaymentRequest,
  StripePaymentResponse,
  CustomerDetails,
  StripeError
} from '../types/stripe';

// Use your publishable key
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51RI5OxLAtzNL8J04YZaRtAaHpvLSX7Klc6TXfkg3sqErvzGUhiH2jYcljeguoUeS2kmzq8Ctv8BZpzS7YlSo13Ss00fTKMNYyW';

class StripeService {
  private stripePromise: Promise<Stripe | null>;
  private apiUrl = 'http://localhost:3000/api';

  constructor() {
    console.log('Initializing Stripe Service');
    this.stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }

  /**
   * Get the Stripe instance
   */
  async getStripe(): Promise<Stripe | null> {
    return this.stripePromise;
  }

  /**
   * Create a payment session with Stripe
   */
  async createPaymentSession(
    amount: number,
    currency: string = 'usd',
    customerDetails: CustomerDetails,
    bookingDetails: any
  ): Promise<StripePaymentSession> {
    try {
      console.log('Creating Stripe payment session:', { amount, currency, customerDetails });
      
      const response = await axios.post(
        `${this.apiUrl}/payments/create-session`,
        {
          amount,
          currency,
          customerDetails,
          bookingDetails
        },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      console.log('Payment session created:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error creating payment session:', error);
      throw error;
    }
  }

  /**
   * Confirm card payment with Stripe
   */
  async confirmCardPayment(
    clientSecret: string,
    paymentMethod: any,
    customerDetails: CustomerDetails
  ): Promise<StripePaymentResponse> {
    try {
      console.log('Confirming card payment:', { clientSecret: '***', paymentMethod, customerDetails });
      
      const stripe = await this.getStripe();
      if (!stripe) {
        throw new Error('Stripe failed to load');
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod,
        receipt_email: customerDetails.email
      });

      if (result.error) {
        console.error('Payment failed:', result.error);
        return {
          success: false,
          error: {
            type: result.error.type,
            code: result.error.code,
            message: result.error.message || 'Unknown error',
            decline_code: result.error.decline_code,
            param: result.error.param
          },
          status: 'failed'
        };
      }

      console.log('Payment succeeded:', result.paymentIntent);
      return {
        success: true,
        paymentIntentId: result.paymentIntent?.id,
        status: result.paymentIntent?.status
      };
    } catch (error) {
      console.error('Error confirming payment:', error);
      return {
        success: false,
        error: {
          type: 'api_error',
          message: error instanceof Error ? error.message : 'Unknown error'
        }
      };
    }
  }

  /**
   * Retrieve payment intent status
   */
  async retrievePaymentIntent(clientSecret: string): Promise<StripePaymentIntent | null> {
    try {
      console.log('Retrieving payment intent:', { clientSecret: '***' });
      
      const stripe = await this.getStripe();
      if (!stripe) {
        throw new Error('Stripe failed to load');
      }

      const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);
      
      if (!paymentIntent) {
        return null;
      }
      
      console.log('Payment intent retrieved:', paymentIntent);
      return {
        id: paymentIntent.id,
        clientSecret,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status
      };
    } catch (error) {
      console.error('Error retrieving payment intent:', error);
      return null;
    }
  }

  /**
   * Validate if the customer details are complete
   */
  validateCustomerDetails(customerDetails: Partial<CustomerDetails>): { isValid: boolean; errors: Partial<Record<keyof CustomerDetails, string>> } {
    const errors: Partial<Record<keyof CustomerDetails, string>> = {};
    
    if (!customerDetails.name || customerDetails.name.trim() === '') {
      errors.name = 'Name is required';
    }
    
    if (!customerDetails.email || customerDetails.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!this.isValidEmail(customerDetails.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!customerDetails.phone || customerDetails.phone.trim() === '') {
      errors.phone = 'Phone number is required';
    }
    
    if (!customerDetails.country || customerDetails.country.trim() === '') {
      errors.country = 'Country is required';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
  
  /**
   * Validate email format
   */
  private isValidEmail(email: string): boolean {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
}

export default new StripeService(); 