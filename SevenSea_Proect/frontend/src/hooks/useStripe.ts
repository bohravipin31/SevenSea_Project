import { useState, useCallback } from 'react';
import { CustomerDetails, StripePaymentSession, StripePaymentResponse } from '../types/stripe';
import StripeService from '../services/StripeService';

export const useStripe = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentSession, setPaymentSession] = useState<StripePaymentSession | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<string | null>(null);

  const createPaymentSession = useCallback(async (
    amount: number,
    currency: string,
    customerDetails: CustomerDetails,
    bookingDetails: any
  ): Promise<StripePaymentSession | null> => {
    try {
      setLoading(true);
      setError(null);
      
      const session = await StripeService.createPaymentSession(
        amount,
        currency,
        customerDetails,
        bookingDetails
      );
      
      setPaymentSession(session);
      return session;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create payment session';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const confirmCardPayment = useCallback(async (
    clientSecret: string,
    paymentMethod: any,
    customerDetails: CustomerDetails
  ): Promise<StripePaymentResponse> => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await StripeService.confirmCardPayment(
        clientSecret,
        paymentMethod,
        customerDetails
      );
      
      if (result.success) {
        setPaymentStatus(result.status || 'succeeded');
      } else {
        setError(result.error?.message || 'Payment failed');
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process payment';
      setError(errorMessage);
      
      return {
        success: false,
        error: {
          type: 'api_error',
          message: errorMessage
        }
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const validateCustomerDetails = useCallback((
    customerDetails: Partial<CustomerDetails>
  ) => {
    return StripeService.validateCustomerDetails(customerDetails);
  }, []);

  return {
    loading,
    error,
    paymentSession,
    paymentStatus,
    createPaymentSession,
    confirmCardPayment,
    validateCustomerDetails,
    resetError: () => setError(null)
  };
}; 