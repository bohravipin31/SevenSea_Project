import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CustomerDetails } from '../types/stripe';
import { FaLock, FaInfoCircle } from 'react-icons/fa';
import { StripeCardElement } from '@stripe/stripe-js';

interface StripePaymentFormProps {
  clientSecret: string;
  amount: number;
  currency: string;
  customerDetails: CustomerDetails;
  onPaymentSuccess: (paymentIntentId: string) => void;
  onPaymentError: (error: any) => void;
  isProcessing: boolean;
  setIsProcessing: (isProcessing: boolean) => void;
}

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#32325d',
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#aab7c4'
      }
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a'
    }
  },
  hidePostalCode: true
};

const StripePaymentForm: React.FC<StripePaymentFormProps> = ({
  clientSecret,
  amount,
  currency,
  customerDetails,
  onPaymentSuccess,
  onPaymentError,
  isProcessing,
  setIsProcessing
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState<string | null>(null);
  const [cardComplete, setCardComplete] = useState(false);

  useEffect(() => {
    console.log('StripePaymentForm mounted with client secret: [SECRET]');
    // Clean up card error when component unmounts
    return () => {
      setCardError(null);
    };
  }, []);

  const handleCardChange = (event: any) => {
    console.log('Card details changed:', event.complete ? 'Complete' : 'Incomplete');
    setCardComplete(event.complete);
    setCardError(event.error ? event.error.message : null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      console.error('Stripe has not loaded yet');
      return;
    }

    if (!cardComplete) {
      console.warn('Card details are incomplete');
      setCardError('Please complete your card details');
      return;
    }

    try {
      setIsProcessing(true);
      console.log('Processing payment...');

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error('Card element not found');
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement as unknown as StripeCardElement,
          billing_details: {
            name: customerDetails.name,
            email: customerDetails.email,
            phone: customerDetails.phone,
            address: {
              country: customerDetails.country
            }
          }
        }
      });

      if (result.error) {
        console.error('Payment failed:', result.error);
        setCardError(result.error.message || 'An error occurred while processing your payment');
        onPaymentError(result.error);
      } else if (result.paymentIntent?.status === 'succeeded') {
        console.log('Payment succeeded:', result.paymentIntent);
        onPaymentSuccess(result.paymentIntent.id);
      } else {
        console.warn('Unexpected payment status:', result.paymentIntent?.status);
        setCardError('Payment processing failed. Please try again.');
        onPaymentError({ message: 'Unexpected payment status' });
      }
    } catch (error) {
      console.error('Error processing payment:', error);
      setCardError('An unexpected error occurred. Please try again later.');
      onPaymentError(error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Format currency for display
  const formatAmount = (amount: number, currency: string): string => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase()
    });
    
    return formatter.format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="rounded-full bg-blue-100 p-2 mr-3">
          <FaLock className="text-blue-600" size={16} />
        </div>
        <h3 className="text-lg font-medium">Secure Payment</h3>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Card Element */}
        <div className="mb-4">
          <label htmlFor="card-element" className="block text-sm font-medium text-gray-700 mb-2">
            Card Details
          </label>
          <div className="border border-gray-300 rounded-md p-4 bg-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
            <CardElement 
              id="card-element"
              options={CARD_ELEMENT_OPTIONS} 
              onChange={handleCardChange}
            />
          </div>
          {cardError && (
            <div className="mt-2 text-sm text-red-600 flex items-start">
              <FaInfoCircle className="flex-shrink-0 mr-2 mt-0.5" />
              <span>{cardError}</span>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-4 rounded-md mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium">Amount to be charged:</span>
            <span className="font-bold">{formatAmount(amount, currency)}</span>
          </div>
          <div className="text-xs text-gray-500">
            You'll be charged immediately
          </div>
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={!stripe || !cardComplete || isProcessing}
          className={`w-full py-3 px-4 bg-black text-white font-medium rounded-md shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors ${
            (!stripe || !cardComplete || isProcessing) ? 'opacity-60 cursor-not-allowed' : ''
          }`}
        >
          {isProcessing ? 'Processing...' : `Pay ${formatAmount(amount, currency)}`}
        </button>

        {/* Secure Payment Message */}
        <div className="mt-4 flex items-center justify-center text-xs text-gray-500">
          <FaLock className="mr-1" size={12} />
          <span>Payments are secure and encrypted</span>
        </div>
      </form>
    </div>
  );
};

export default StripePaymentForm; 