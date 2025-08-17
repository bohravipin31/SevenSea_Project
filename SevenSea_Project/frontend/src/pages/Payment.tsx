import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  FaLock, 
  FaCreditCard, 
  FaPaypal, 
  FaGooglePay, 
  FaApplePay, 
  FaWallet, 
  FaShieldAlt, 
  FaInfoCircle,
  FaPlane,
  FaHotel,
  FaShip,
  FaUmbrella,
  FaCompass,
  FaCheck,
  FaExclamationTriangle
} from 'react-icons/fa';
import PaymentService, { 
  PaymentDetails, 
  PaymentMethod, 
  CardDetails
} from '../services/PaymentService';
import { useCurrency } from '../context/CurrencyContext';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Elements } from '@stripe/react-stripe-js';
import { CustomerDetails, StripePaymentSession } from '../types/stripe';
import { useStripe } from '../hooks/useStripe';
import StripeService from '../services/StripeService';
import StripePaymentForm from '../components/StripePaymentForm';
import { BookingSummary } from '../types/booking';

// Mock booking details that would come from previous page or API
interface BookingData {
  id: string;
  hotelName: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  basePrice: number;
  taxes: number;
  totalAmount: number;
  currency: string;
  customerId: string;
}

// Add the FloatingElement component with proper TypeScript typing
const FloatingElement = ({ 
  icon: Icon, 
  delay = 0, 
  size = 'md' as 'sm' | 'md' | 'lg', 
  position = '' 
}: {
  icon: React.ComponentType<any>;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  position: string;
}) => {
  const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl'
  };
  
  return (
    <motion.div 
      className={`absolute ${position} ${sizeClasses[size]} text-gray-600 opacity-80 z-0`}
      animate={{ 
        y: [0, -15, 0], 
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity, 
        repeatType: 'loop',
        delay 
      }}
    >
      <Icon />
    </motion.div>
  );
};

// Payment successful component
const PaymentSuccess = ({ 
  paymentId, 
  bookingData, 
  onContinue 
}: { 
  paymentId: string; 
  bookingData: BookingSummary; 
  onContinue: () => void; 
}) => {
  return (
    <div className="text-center p-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaCheck className="text-green-600 text-3xl" />
      </div>
      <h2 className="text-2xl font-medium mb-2">Payment Successful!</h2>
      <p className="text-gray-600 mb-6">
        Your payment of {bookingData.pricing.total} {bookingData.pricing.currency} has been processed successfully.
      </p>
      <div className="bg-gray-50 p-4 rounded-md mb-6 text-left">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="text-gray-600">Payment ID:</div>
          <div>{paymentId}</div>
          <div className="text-gray-600">Booking ID:</div>
          <div>{bookingData.id}</div>
          <div className="text-gray-600">Date:</div>
          <div>{new Date().toLocaleDateString()}</div>
        </div>
      </div>
      <button
        onClick={onContinue}
        className="w-full py-3 px-4 bg-black text-white font-medium rounded-md shadow-sm hover:bg-gray-800 transition-colors"
      >
        Continue to Booking Confirmation
      </button>
    </div>
  );
};

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {} = useCurrency();
  const { createPaymentSession, loading: stripeLoading, error: stripeError } = useStripe();
  const [stripePromise, setStripePromise] = useState<any>(null);
  
  // Payment state
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: '',
    email: '',
    phone: '',
    country: 'IN'
  });
  const [bookingData, setBookingData] = useState<BookingSummary | null>(null);
  const [paymentProvider, setPaymentProvider] = useState<'stripe' | 'razorpay'>('stripe');
  const [paymentSession, setPaymentSession] = useState<StripePaymentSession | null>(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentId, setPaymentId] = useState<string | null>(null);
  
  // Load Stripe
  useEffect(() => {
    const initializeStripe = async () => {
      const stripe = await StripeService.getStripe();
      setStripePromise(stripe);
    };
    
    initializeStripe();
  }, []);
  
  // Load booking data from location state
  useEffect(() => {
    if (location.state) {
      const { customerDetails: custDetails, bookingData: booking, paymentProvider: provider } = location.state;
      
      if (custDetails) {
        setCustomerDetails(custDetails);
      }
      
      if (booking) {
        setBookingData(booking);
      }
      
      if (provider) {
        setPaymentProvider(provider);
      }
      
      // Create payment session
      if (custDetails && booking) {
        handleCreatePaymentSession(custDetails, booking);
      }
    } else {
      // If there's no state, redirect back to checkout
        navigate('/checkout');
    }
  }, [location, navigate]);

  // Create payment session
  const handleCreatePaymentSession = async (customerData: CustomerDetails, bookingDetails: BookingSummary) => {
    if (!bookingDetails) return;
    
    try {
      const session = await createPaymentSession(
        bookingDetails.pricing.total,
        bookingDetails.pricing.currency.toLowerCase(),
        customerData,
        {
          bookingId: bookingDetails.id,
          bookingType: bookingDetails.type,
          bookingTitle: bookingDetails.title
        }
      );
      
      if (session) {
        setPaymentSession(session);
      } else {
        setPaymentError('Failed to create payment session. Please try again.');
      }
    } catch (error) {
      console.error('Error creating payment session:', error);
      setPaymentError('Failed to initialize payment. Please try again later.');
    }
  };

  // Handle successful payment
  const handlePaymentSuccess = (paymentIntentId: string) => {
    setPaymentId(paymentIntentId);
    setPaymentComplete(true);
    setPaymentProcessing(false);
  };

  // Handle payment error
  const handlePaymentError = (error: any) => {
    console.error('Payment error:', error);
    setPaymentError(error.message || 'Payment failed. Please try again.');
    setPaymentProcessing(false);
  };

  // Handle Razorpay payment
  const handleRazorpayPayment = () => {
    if (!bookingData) return;
    
    // Here you would normally initialize Razorpay
    const options = {
      key: 'rzp_test_yourkeyhere', // Replace with your Razorpay key
      amount: bookingData.pricing.total * 100, // Razorpay expects amount in paise
      currency: bookingData.pricing.currency,
      name: 'SevenSea Travel',
      description: `Booking for ${bookingData.title}`,
      image: '/logo.png',
      order_id: '', // This would come from your server
      handler: function(response: any) {
        handlePaymentSuccess(response.razorpay_payment_id);
      },
      prefill: {
        name: customerDetails.name,
        email: customerDetails.email,
        contact: customerDetails.phone
      },
      theme: {
        color: '#000000'
      }
    };
    
    // This is just a placeholder - in a real implementation,
    // you'd create a Razorpay instance and open the payment form
    console.info('Razorpay integration is a placeholder in this demo');
    
    // Mock successful payment after 2 seconds
    setPaymentProcessing(true);
    setTimeout(() => {
      handlePaymentSuccess('rzp_mock_' + Date.now());
    }, 2000);
  };

  // Continue to booking confirmation
  const handleContinueToConfirmation = () => {
    if (!bookingData || !paymentId) return;
    
    navigate('/booking-confirmation', {
      state: {
        bookingData,
        paymentId,
        customerDetails
      }
    });
  };

  // Format currency with correct display
  const formatCurrency = (amount: number, currencyCode: string = 'USD') => {
    // Check if we're showing converted amounts (USD for Stripe)
    const originalCurrency = location.state?.originalCurrency;
    
    // If we have original currency info and this is a payment display (not success screen)
    if (originalCurrency && !paymentComplete && currencyCode === 'USD') {
      // Use $ for USD
      return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    
    // Default formatting based on currency code
    const currencySymbol = getCurrencySymbol(currencyCode);
    return `${currencySymbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  
  // Get currency symbol helper
  const getCurrencySymbol = (currencyCode: string): string => {
    switch (currencyCode.toUpperCase()) {
      case 'USD': return '$';
      case 'EUR': return '€';
      case 'GBP': return '£';
      case 'INR': return '₹';
      case 'JPY': return '¥';
      default: return currencyCode;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <FloatingElement icon={FaPlane} delay={0} size="lg" position="top-40 left-20" />
        <FloatingElement icon={FaHotel} delay={1} size="md" position="top-60 right-40" />
        <FloatingElement icon={FaShip} delay={2} size="lg" position="bottom-40 left-10" />
        <FloatingElement icon={FaUmbrella} delay={1.5} size="sm" position="bottom-60 right-20" />
        <FloatingElement icon={FaCompass} delay={2.5} size="md" position="top-1/3 left-1/2" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-24 pb-12 relative z-10">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">
          {paymentComplete ? 'Payment Successful' : 'Complete Your Payment'}
        </h1>
        
        {bookingData && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {paymentComplete ? (
              <PaymentSuccess 
                paymentId={paymentId!} 
                bookingData={bookingData} 
                onContinue={handleContinueToConfirmation} 
              />
            ) : (
              <div className="p-6">
              {paymentError && (
                  <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-md flex items-start">
                    <FaExclamationTriangle className="flex-shrink-0 mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium">Payment Error</p>
                      <p className="text-sm">{paymentError}</p>
                    </div>
                  </div>
                )}
                
                {stripeLoading || !paymentSession ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                    <p>Preparing your payment...</p>
                  </div>
                ) : (
                  <>
                    {paymentProvider === 'stripe' && stripePromise && (
                      <Elements stripe={stripePromise}>
                        <StripePaymentForm 
                          clientSecret={paymentSession.clientSecret}
                          amount={bookingData.pricing.total}
                          currency={bookingData.pricing.currency.toLowerCase()}
                          customerDetails={customerDetails}
                          onPaymentSuccess={handlePaymentSuccess}
                          onPaymentError={handlePaymentError}
                          isProcessing={paymentProcessing}
                          setIsProcessing={setPaymentProcessing}
                        />
                      </Elements>
                    )}
                    
                    {paymentProvider === 'razorpay' && (
                      <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="mb-6">
                          <h3 className="text-lg font-medium mb-4">Pay with Razorpay</h3>
                          <p className="text-gray-600 mb-4">
                            You'll be redirected to Razorpay to complete your payment securely.
                          </p>
                          <div className="bg-gray-50 p-4 rounded-md mb-4">
                            <p className="flex justify-between">
                              <span className="text-gray-600">Amount:</span>
                              <span className="font-bold">{formatCurrency(bookingData.pricing.total, bookingData.pricing.currency)}</span>
                            </p>
                          </div>
                        </div>
                        
                        <button
                          onClick={handleRazorpayPayment}
                          disabled={paymentProcessing}
                          className={`w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 transition-colors ${
                            paymentProcessing ? 'opacity-60 cursor-not-allowed' : ''
                          }`}
                        >
                          {paymentProcessing ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Processing...
                            </>
                          ) : 'Pay with Razorpay'}
                        </button>
                      </div>
                    )}
                  </>
                )}
                
                {/* Booking Summary */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-medium mb-4">Booking Summary</h3>
                  
                  <div className="flex items-center mb-4">
                    <img
                      src={bookingData.image}
                      alt={bookingData.title}
                      className="w-16 h-16 object-cover rounded-md mr-4"
                    />
                    <div>
                      <h4 className="font-medium">{bookingData.title}</h4>
                      <p className="text-sm text-gray-500">{bookingData.details.location}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price</span>
                      <span>{formatCurrency(bookingData.pricing.basePrice, bookingData.pricing.currency)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Taxes & Fees</span>
                      <span>{formatCurrency(bookingData.pricing.taxes + bookingData.pricing.fees, bookingData.pricing.currency)}</span>
                    </div>
                    
                    {bookingData.pricing.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-{formatCurrency(bookingData.pricing.discount, bookingData.pricing.currency)}</span>
                  </div>
                )}
                
                    {bookingData.pricing.advisorFee && bookingData.pricing.advisorFee > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Advisor Fee {bookingData.pricing.advisorName ? `(${bookingData.pricing.advisorName})` : ''}</span>
                        <span>{formatCurrency(bookingData.pricing.advisorFee, bookingData.pricing.currency)}</span>
                </div>
                    )}
                    
                    <div className="flex justify-between pt-2 border-t border-gray-200 font-bold">
                      <span>Total</span>
                      <span>{formatCurrency(bookingData.pricing.total, bookingData.pricing.currency)}</span>
          </div>
          
                    {/* Original currency note if converted */}
                    {location.state?.originalCurrency && bookingData.pricing.currency === 'USD' && (
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>Original amount:</span>
                        <span>{getCurrencySymbol(location.state.originalCurrency.code)}{location.state.originalCurrency.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment; 