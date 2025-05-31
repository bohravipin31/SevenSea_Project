import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaLock, FaCreditCard, FaRupeeSign, FaGooglePay, FaPaypal, FaPlane, FaHotel, FaShip, FaUmbrella, FaCompass, FaUser, FaEnvelope, FaPhone, FaGlobe } from 'react-icons/fa';
import { useCurrency } from '../context/CurrencyContext';
import { motion } from 'framer-motion';
import { CustomerDetails } from '../types/stripe';
import { useStripe } from '../hooks/useStripe';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'wallet' | 'paypal' | 'crypto';

interface BookingSummary {
  id: string;
  type: 'flight' | 'hotel' | 'tour' | 'car' | 'bike' | 'adventure'; 
  title: string;
  image: string;
  details: {
    date?: string;
    location?: string;
    passengers?: number;
    rooms?: number;
    nights?: number;
    type?: string;
    transmission?: string;
    fuelType?: string;
    withDriver?: string;
    selfDrive?: string;
    engineCC?: number;
    features?: string[];
    tourType?: string;
    adventureType?: string;
    difficulty?: string;
    duration?: string;
    groupSize?: string;
    [key: string]: any;
  };
  pricing: {
    basePrice: number;
    taxes: number;
    fees: number;
    discount: number;
    advisorFee?: number;
    advisorName?: string;
    total: number;
    currency: string;
  };
}

// Mock booking data - in a real app, this would come from a booking context or API
const mockBooking: BookingSummary = {
  id: 'BK12345678',
  type: 'hotel',
  title: 'Grand Hyatt Mumbai',
  image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000',
  details: {
    date: '15 May - 20 May, 2023',
    location: 'Mumbai, India',
    rooms: 1,
    nights: 5,
    guests: 2
  },
  pricing: {
    basePrice: 50000,
    taxes: 9000,
    fees: 2000,
    discount: 5000,
    total: 56000,
    currency: 'INR'
  }
};

// Add FloatingElement component with proper TypeScript types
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

// Payment method card component
interface PaymentMethodCardProps {
  icon: React.ReactNode;
  name: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  icon,
  name,
  selected,
  onClick,
  disabled = false
}) => {
  return (
    <div 
      className={`flex flex-col items-center justify-center p-3 border rounded-lg ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} transition-all ${
        selected 
          ? 'border-black bg-gray-50 shadow-sm' 
          : 'border-gray-200 hover:border-gray-400'
      }`}
      onClick={disabled ? undefined : onClick}
    >
      <div className="mb-2">
        {icon}
      </div>
      <span className={`text-sm ${selected ? 'font-medium' : 'text-gray-600'}`}>
        {name}
      </span>
      {disabled && (
        <span className="text-xs text-red-500 mt-1">Coming soon</span>
      )}
    </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currency, rates } = useCurrency();
  const { validateCustomerDetails } = useStripe();
  const { user } = useAuth();
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Payment state
  const [paymentProvider, setPaymentProvider] = useState<'stripe' | 'razorpay'>('stripe');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingData, setBookingData] = useState<BookingSummary>(mockBooking);
  
  // Customer details state
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: '',
    email: '',
    phone: '',
    country: 'IN'
  });
  
  // Form validation state
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});

  // Fetches booking data - would normally come from context or API
  useEffect(() => {
    // Check if we have car details in the location state
    if (location.state && location.state.carDetails) {
      console.log('Found car details in location state:', location.state.carDetails);
      const car = location.state.carDetails;
      setBookingData(car);
    }
    // Check if we have bike details in the location state
    else if (location.state && location.state.bikeDetails) {
      console.log('Found bike details in location state:', location.state.bikeDetails);
      const bike = location.state.bikeDetails;
      setBookingData(bike);
    }
    // Check if we have flight details in the location state
    else if (location.state && location.state.flightDetails) {
      console.log('Found flight details in location state:', location.state.flightDetails);
      const flight = location.state.flightDetails;
      
      // Create booking data from flight details
      const flightBooking: BookingSummary = {
        id: flight.id,
        type: 'flight',
        title: `${flight.airline} (${flight.flightNumber})`,
        image: flight.airlineLogo,
        details: {
          date: `${new Date().toLocaleDateString()} (${flight.departTime} - ${flight.arriveTime})`,
          location: `${flight.from} to ${flight.to}`,
          passengers: 1, // Default, could be from form
        },
        pricing: {
          basePrice: flight.price,
          taxes: Math.round(flight.price * 0.18), // Example tax calculation
          fees: Math.round(flight.price * 0.05), // Example fees
          discount: 0,
          total: Math.round(flight.price * 1.23), // Base + taxes + fees
          currency: flight.baseCurrency
        }
      };
      
      setBookingData(flightBooking);
    }
    // Check if we have tour/adventure details from Tours page
    else if (location.state && location.state.itemDetails) {
      console.log('Found item details in location state:', location.state.itemDetails);
      const item = location.state.itemDetails;
      console.log('Item pricing details:', item.pricing);
      
      // Make sure any optional properties like advisorFee are properly handled
      setBookingData({
        ...item,
        pricing: {
          ...item.pricing,
          // Ensure advisorFee exists if it's not present
          advisorFee: item.pricing.advisorFee || 0
        }
      });
    }
    // Check localStorage for saved item
    else {
      const savedItem = localStorage.getItem('selectedItem');
      if (savedItem) {
        try {
          const item = JSON.parse(savedItem);
          console.log('Found item in localStorage:', item);
          
          // Create booking data from item details
          const itemBooking: BookingSummary = {
            id: item.id,
            type: item.type,
            title: item.title,
            image: item.image,
            details: {
              date: item.details.date,
              location: item.details.location,
              rooms: item.details.rooms,
              nights: item.details.nights,
              guests: item.details.guests
            },
            pricing: {
              basePrice: item.pricing.basePrice,
              taxes: item.pricing.taxes,
              fees: item.pricing.fees,
              discount: item.pricing.discount,
              total: item.pricing.total,
              currency: item.pricing.currency
            }
          };
          
          setBookingData(itemBooking);
          return;
        } catch (e) {
          console.error('Error parsing saved item data:', e);
        }
      }
      
      // For demo, we'll use mock data if nothing is found
      console.log('No booking data found, using mock data');
      setBookingData(mockBooking);
    }
  }, [location]);

  // Validate customer details
  const validateForm = () => {
    const validation = validateCustomerDetails(customerDetails);
    setFormErrors(validation.errors);
    return validation.isValid;
  };

  const handleCustomerDetailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCustomerDetails(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user types
    if (formErrors[name as keyof CustomerDetails]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleContinueToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please sign in to continue with your booking');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }
    
    if (paymentProvider === 'razorpay') {
      toast.error('Razorpay integration is coming soon. Please use Stripe for now.');
      return;
    }
    
    try {
      setIsProcessing(true);
      
      // Convert all amounts to USD for payment processing
      const convertToUSD = (amount: number, sourceCurrency: string = 'INR'): number => {
        if (!rates['USD'] || !rates[sourceCurrency]) {
          return amount; // Fallback if rates not available
        }
        
        // Convert from source currency to USD
        const convertedAmount = amount * (rates['USD'] / rates[sourceCurrency]);
        return convertedAmount;
      };
      
      // Create a copy of booking data with USD currency
      const usdBookingData = {
        ...bookingData,
        pricing: {
          ...bookingData.pricing,
          basePrice: convertToUSD(bookingData.pricing.basePrice, bookingData.pricing.currency),
          taxes: convertToUSD(bookingData.pricing.taxes, bookingData.pricing.currency),
          fees: convertToUSD(bookingData.pricing.fees, bookingData.pricing.currency),
          discount: convertToUSD(bookingData.pricing.discount, bookingData.pricing.currency),
          advisorFee: bookingData.pricing.advisorFee 
            ? convertToUSD(bookingData.pricing.advisorFee, bookingData.pricing.currency) 
            : 0,
          total: convertToUSD(bookingData.pricing.total, bookingData.pricing.currency),
          currency: 'USD' // Set currency to USD
        }
      };
      
      // Prepare booking details for payment
      const bookingDetails = {
        id: usdBookingData.id,
        type: usdBookingData.type,
        title: usdBookingData.title,
        amount: usdBookingData.pricing.total,
        currency: 'USD', // Hardcode to USD for payment
      };
      
      // Navigate to payment page with customer details and booking info
      navigate('/payment', {
        state: {
          customerDetails,
          bookingData: usdBookingData,
          paymentProvider,
          originalCurrency: {
            code: bookingData.pricing.currency,
            amount: bookingData.pricing.total
          }
        }
      });
    } catch (err) {
      console.error('Error preparing payment:', err);
      setError(err instanceof Error ? err.message : 'Failed to process your request');
      toast.error('There was a problem processing your request');
    } finally {
      setIsProcessing(false);
    }
  };

  // Formats currency based on the selected currency in context
  const formatCurrency = (amount: number, sourceCurrency: string = 'INR') => {
    if (!rates[currency.code] || !rates[sourceCurrency]) {
      return `${currency.symbol}${amount.toLocaleString()}`;
    }
    
    const convertedAmount = amount * (rates[currency.code] / rates[sourceCurrency]);
    return `${currency.symbol}${convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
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
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">Checkout</h1>
        
        <div className="flex flex-col-reverse md:flex-row gap-8">
          {/* Customer Information Form */}
          <div className="w-full md:w-2/3">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-medium mb-4">Your Information</h2>
              
              <form onSubmit={handleContinueToPayment}>
                <div className="space-y-6">
                  {/* Customer Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaUser className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={customerDetails.name}
                        onChange={handleCustomerDetailChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.name ? 'border-red-300' : 'border-gray-300'
                        } rounded-md shadow-sm focus:ring-black focus:border-black`}
                        placeholder="John Doe"
                      />
                    </div>
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                    )}
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaEnvelope className="text-gray-400" />
                      </div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={customerDetails.email}
                        onChange={handleCustomerDetailChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.email ? 'border-red-300' : 'border-gray-300'
                        } rounded-md shadow-sm focus:ring-black focus:border-black`}
                        placeholder="john.doe@example.com"
                      />
                    </div>
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                    )}
                  </div>
                  
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaPhone className="text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={customerDetails.phone}
                        onChange={handleCustomerDetailChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.phone ? 'border-red-300' : 'border-gray-300'
                        } rounded-md shadow-sm focus:ring-black focus:border-black`}
                        placeholder="+91 9876543210"
                      />
                    </div>
                    {formErrors.phone && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                    )}
                  </div>
                  
                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                      Country
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaGlobe className="text-gray-400" />
                      </div>
                      <select
                        id="country"
                        name="country"
                        value={customerDetails.country}
                        onChange={handleCustomerDetailChange}
                        className={`block w-full pl-10 pr-3 py-2 border ${
                          formErrors.country ? 'border-red-300' : 'border-gray-300'
                        } rounded-md shadow-sm focus:ring-black focus:border-black`}
                      >
                        <option value="IN">India</option>
                        <option value="US">United States</option>
                        <option value="GB">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                        <option value="SG">Singapore</option>
                        <option value="AE">United Arab Emirates</option>
                      </select>
                    </div>
                    {formErrors.country && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.country}</p>
                    )}
                  </div>
                  
                  {/* Payment Provider Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <PaymentMethodCard
                        icon={<img src="/images/payment/stripe.svg" alt="Stripe" className="w-12 h-8 object-contain" />}
                        name="Stripe"
                        selected={paymentProvider === 'stripe'}
                        onClick={() => setPaymentProvider('stripe')}
                      />
                      <PaymentMethodCard
                        icon={<img src="/images/payment/razorpay.svg" alt="Razorpay" className="w-12 h-8 object-contain" />}
                        name="Razorpay"
                        selected={paymentProvider === 'razorpay'}
                        onClick={() => setPaymentProvider('razorpay')}
                        disabled={true}
                      />
                    </div>
                    {paymentProvider === 'razorpay' && (
                      <p className="mt-2 text-xs text-red-500">
                        Razorpay integration is coming soon. Please use Stripe for now.
                      </p>
                    )}
                  </div>
                  
                  {/* Continue to Payment */}
                  <div className="mt-6">
                    {!user ? (
                      <button
                        type="button"
                        onClick={() => navigate('/login', { state: { from: '/checkout' } })}
                        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors"
                      >
                        <FaUser className="mr-2" />
                        Sign in to Book
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors"
                      >
                        {isProcessing ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                          </>
                        ) : (
                          <>
                            Continue to Payment
                            <FaLock className="ml-2" />
                          </>
                        )}
                      </button>
                    )}
                    
                    {error && (
                      <div className="mt-3 text-sm text-red-600">
                        {error}
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
          
          {/* Booking Summary */}
          <div className="w-full md:w-1/3">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h2 className="text-xl font-medium mb-4">Booking Summary</h2>
              
              <div className="flex items-center mb-4">
                <img
                  src={bookingData.image}
                  alt={bookingData.title}
                  className="w-20 h-20 object-cover rounded-md mr-4"
                />
                <div>
                  <h3 className="font-medium">{bookingData.title}</h3>
                  <p className="text-sm text-gray-500">{bookingData.details.location}</p>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Dates</span>
                  <span>{bookingData.details.date}</span>
                </div>
                
                {bookingData.details.nights && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Duration</span>
                    <span>{bookingData.details.nights} nights</span>
                  </div>
                )}
                
                {bookingData.details.rooms && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Rooms</span>
                    <span>{bookingData.details.rooms}</span>
                  </div>
                )}
                
                {bookingData.details.passengers && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Passengers</span>
                    <span>{bookingData.details.passengers}</span>
                  </div>
                )}
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Base Price</span>
                  <span>{formatCurrency(bookingData.pricing.basePrice, bookingData.pricing.currency)}</span>
                </div>
                
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span>{formatCurrency(bookingData.pricing.taxes + bookingData.pricing.fees, bookingData.pricing.currency)}</span>
                </div>
                
                {bookingData.pricing.discount > 0 && (
                  <div className="flex justify-between mb-2 text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(bookingData.pricing.discount, bookingData.pricing.currency)}</span>
                  </div>
                )}
                
                {bookingData.pricing.advisorFee && bookingData.pricing.advisorFee > 0 && (
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Advisor Fee ({bookingData.pricing.advisorName})</span>
                    <span>{formatCurrency(bookingData.pricing.advisorFee, bookingData.pricing.currency)}</span>
                  </div>
                )}
                
                <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(bookingData.pricing.total, bookingData.pricing.currency)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;