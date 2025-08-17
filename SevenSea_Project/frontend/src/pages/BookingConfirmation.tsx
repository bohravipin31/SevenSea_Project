import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaDownload, FaEnvelope, FaCalendarAlt, FaMapMarkerAlt, FaUserFriends } from 'react-icons/fa';
import { useCurrency } from '../context/CurrencyContext';

interface BookingDetails {
  id: string;
  reference: string;
  type: 'flight' | 'hotel' | 'tour' | 'car' | 'bike';
  title: string;
  image: string;
  details: {
    date?: string;
    location?: string;
    passengers?: number;
    rooms?: number;
    nights?: number;
    guests?: number;
    [key: string]: any;
  };
  pricing: {
    total: number;
    currency: string;
  };
  payment: {
    method: string;
    transactionId: string;
    date: string;
  };
  customerDetails: {
    name: string;
    email: string;
    phone: string;
  };
}

// Mock booking confirmation data - would come from API in real app
const mockBookingDetails: BookingDetails = {
  id: 'BK12345678',
  reference: 'REF78901234',
  type: 'hotel',
  title: 'Grand Hyatt Mumbai',
  image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000',
  details: {
    date: '15 May - 20 May, 2023',
    location: 'Mumbai, India',
    rooms: 1,
    nights: 5,
    guests: 2,
    checkIn: '3:00 PM',
    checkOut: '12:00 PM'
  },
  pricing: {
    total: 56000,
    currency: 'INR'
  },
  payment: {
    method: 'Credit Card',
    transactionId: 'TXN123456789',
    date: new Date().toLocaleString()
  },
  customerDetails: {
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+91 9876543210'
  }
};

// Render booking details based on type
const renderBookingTypeSpecificDetails = (booking: BookingDetails) => {
  switch (booking.type) {
    case 'hotel':
      return (
        <>
          <div className="flex items-start">
            <FaUserFriends className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Guests</p>
              <p className="font-medium">{booking.details.rooms} Room • {booking.details.guests} Guests</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FaCalendarAlt className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Stay Duration</p>
              <p className="font-medium">{booking.details.nights} Nights</p>
            </div>
          </div>
        </>
      );
    case 'flight':
      return (
        <>
          <div className="flex items-start">
            <FaUserFriends className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Passengers</p>
              <p className="font-medium">{booking.details.passengers} Passengers</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FaCalendarAlt className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Flight Class</p>
              <p className="font-medium">{booking.details.class || 'Economy'}</p>
            </div>
          </div>
        </>
      );
    case 'car':
      return (
        <>
          <div className="flex items-start">
            <FaUserFriends className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Car Type</p>
              <p className="font-medium">{booking.details.type}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FaCalendarAlt className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Rental Duration</p>
              <p className="font-medium">{booking.details.duration || '5'} Days</p>
            </div>
          </div>
        </>
      );
    case 'bike':
      return (
        <>
          <div className="flex items-start">
            <FaUserFriends className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Bike Type</p>
              <p className="font-medium">{booking.details.type} ({booking.details.engineCC} CC)</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <FaCalendarAlt className="text-gray-500 mt-1 mr-2" />
            <div>
              <p className="text-sm text-gray-500">Rental Duration</p>
              <p className="font-medium">{booking.details.duration || '3'} Days</p>
            </div>
          </div>
        </>
      );
    default:
      return null;
  }
};

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currency, rates } = useCurrency();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, this would fetch the booking details using an API
    // const bookingId = new URLSearchParams(location.search).get('id');
    // fetchBookingConfirmation(bookingId)
    //   .then(data => setBooking(data))
    //   .catch(err => setError('Unable to load booking details'))
    //   .finally(() => setLoading(false));
    
    // For demo, simulate API request with timeout
    const timer = setTimeout(() => {
      setBooking(mockBookingDetails);
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [location]);

  // Formats currency based on the selected currency in context
  const formatCurrency = (amount: number, sourceCurrency: string = 'INR') => {
    if (!rates[currency.code] || !rates[sourceCurrency]) {
      return `${currency.symbol}${amount.toLocaleString()}`;
    }
    
    const convertedAmount = amount * (rates[currency.code] / rates[sourceCurrency]);
    return `${currency.symbol}${Math.round(convertedAmount).toLocaleString()}`;
  };

  const handleViewBookings = () => {
    navigate('/my-bookings');
  };

  const handleDownloadReceipt = () => {
    // In a real app, this would generate and download a PDF receipt
    alert('Receipt download functionality would be implemented here');
  };

  const handleEmailReceipt = () => {
    // In a real app, this would send a receipt email
    alert('Email receipt functionality would be implemented here');
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading booking details...</div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="bg-gray-50 min-h-screen pt-20">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="bg-white shadow-lg rounded-lg p-8 text-center">
            <h1 className="text-2xl font-medium text-red-600 mb-4">Error</h1>
            <p className="text-gray-600 mb-6">{error || 'Unable to load booking details'}</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-black text-white rounded-md shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Banner */}
        <div className="bg-green-50 rounded-xl p-6 mb-8 flex items-center">
          <FaCheckCircle className="text-green-500 text-4xl mr-4" />
          <div>
            <h1 className="text-2xl font-semibold text-green-700">Booking Confirmed!</h1>
            <p className="text-green-600">Your booking has been successfully processed and confirmed.</p>
          </div>
        </div>
        
        {/* Booking Reference */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
          <div className="bg-gray-900 text-white p-6">
            <h2 className="text-xl font-semibold">Booking Reference</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500">Booking ID</p>
                <p className="text-lg font-semibold">{booking.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reference Number</p>
                <p className="text-lg font-semibold">{booking.reference}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Method</p>
                <p className="font-medium">{booking.payment.method}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Transaction ID</p>
                <p className="font-medium">{booking.payment.transactionId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Date</p>
                <p className="font-medium">{booking.payment.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-lg font-bold">{formatCurrency(booking.pricing.total, booking.pricing.currency)}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Booking Details */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
          <div className="bg-gray-900 text-white p-6">
            <h2 className="text-xl font-semibold">Booking Details</h2>
          </div>
          <div className="p-6">
            <div className="flex flex-col md:flex-row">
              <div className="mb-4 md:mb-0 md:mr-6">
                <img src={booking.image} alt={booking.title} className="w-full md:w-40 h-40 object-cover rounded-lg" />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-semibold mb-2">{booking.title}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-start">
                    <FaMapMarkerAlt className="text-gray-500 mt-1 mr-2" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{booking.details.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <FaCalendarAlt className="text-gray-500 mt-1 mr-2" />
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-medium">{booking.details.date}</p>
                    </div>
                  </div>
                  
                  {renderBookingTypeSpecificDetails(booking)}
                </div>
                
                {booking.type === 'hotel' && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Check-in Time</p>
                        <p className="font-medium">{booking.details.checkIn}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Check-out Time</p>
                        <p className="font-medium">{booking.details.checkOut}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Customer Information */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
          <div className="bg-gray-900 text-white p-6">
            <h2 className="text-xl font-semibold">Customer Information</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium">{booking.customerDetails.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-medium">{booking.customerDetails.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-medium">{booking.customerDetails.phone}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-md shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <FaDownload className="mr-2" /> Download Receipt
          </button>
          
          <button
            onClick={handleEmailReceipt}
            className="flex items-center justify-center px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <FaEnvelope className="mr-2" /> Email Receipt
          </button>
          
          <button
            onClick={handleViewBookings}
            className="flex items-center justify-center px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            View All Bookings
          </button>
        </div>
        
        {/* Additional Information */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>A confirmation email has been sent to {booking.customerDetails.email}</p>
          <p className="mt-2">If you have any questions, please contact our customer support at support@sevensea.com</p>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation; 