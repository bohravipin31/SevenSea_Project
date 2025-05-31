import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTimes, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaHotel, FaPlane, 
         FaCar, FaBed, FaUtensils, FaWifi, FaSpa, FaSwimmingPool, FaCheckCircle, 
         FaBiking, FaShip, FaRoute, FaMoneyBillWave, FaStar, FaClock, FaInfoCircle } from 'react-icons/fa';
import { useCurrency } from '../context/CurrencyContext';

interface ItemModalProps {
  item: any;
  itemType: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight' | 'adventure';
  onClose: () => void;
}

const ItemModal: React.FC<ItemModalProps> = ({ item, itemType, onClose }) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const { currency, convertAmount } = useCurrency();
  
  const handleImageLoad = () => setImageLoaded(true);
  
  const getDisplayPrice = () => {
    const price = item.price || item.basePrice || 0;
    
    if (typeof convertAmount === 'function') {
      return `${currency.symbol}${Math.round(convertAmount(price)).toLocaleString()}`;
    }
    
    return `${currency.symbol}${price.toLocaleString()}`;
  };
  
  const handleBookNow = () => {
    // Create a booking data object similar to what's expected in Checkout.tsx
    let bookingData;
    
    switch(itemType) {
      case 'flight':
        bookingData = {
          id: item.id,
          type: 'flight',
          title: `${item.airline || item.name || 'Flight'} ${item.flightNumber || ''}`,
          image: item.image || item.airlineLogo,
          details: {
            date: item.date || `${new Date().toLocaleDateString()} (${item.departTime || ''} - ${item.arriveTime || ''})`,
            location: `${item.from || ''} to ${item.to || ''}`,
            passengers: item.passengers || 1
          },
          pricing: {
            basePrice: item.price || 0,
            taxes: Math.round((item.price || 0) * 0.18),
            fees: Math.round((item.price || 0) * 0.05),
            discount: 0,
            total: Math.round((item.price || 0) * 1.23),
            currency: item.baseCurrency || 'INR'
          }
        };
        break;
      
      case 'hotel':
        bookingData = {
          id: item.id,
          type: 'hotel',
          title: item.name,
          image: item.image,
          details: {
            date: item.date || `${new Date().toLocaleDateString()} - ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}`,
            location: item.location,
            rooms: 1,
            nights: 5,
            guests: item.guests || 2
          },
          pricing: {
            basePrice: item.price || 0,
            taxes: Math.round((item.price || 0) * 0.18),
            fees: Math.round((item.price || 0) * 0.05),
            discount: 0,
            total: Math.round((item.price || 0) * 1.23),
            currency: item.baseCurrency || 'INR'
          }
        };
        break;
        
      default:
        bookingData = {
          id: item.id,
          type: itemType,
          title: item.name || item.title,
          image: item.image,
          details: {
            date: item.date || item.duration || `${new Date().toLocaleDateString()} - ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}`,
            location: item.location,
            guests: item.guests || 2
          },
          pricing: {
            basePrice: item.price || 0,
            taxes: Math.round((item.price || 0) * 0.18),
            fees: Math.round((item.price || 0) * 0.05),
            discount: 0,
            total: Math.round((item.price || 0) * 1.23),
            currency: item.baseCurrency || 'INR'
          }
        };
        break;
    }
    
    // Store the booking data
    localStorage.setItem('selectedItem', JSON.stringify(bookingData));
    
    // Navigate to checkout with the data
    navigate('/checkout', { 
      state: { 
        itemId: item.id, 
        itemDetails: bookingData, 
        itemType 
      } 
    });
  };
  
  // Get appropriate title based on item type
  const getItemTitle = () => {
    return item.name || item.title || 
           (itemType === 'car' ? item.model : 
           itemType === 'bike' ? item.model : 
           itemType === 'flight' ? `${item.from} to ${item.to}` : 'Untitled');
  };
  
  // Get appropriate image based on item type
  const getItemImage = () => {
    return item.image || item.imageUrl || item.coverImage || 
           (itemType === 'flight' ? 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05' : 
            '/assets/placeholder.jpg');
  };
  
  // Get appropriate price label based on item type
  const getPriceLabel = () => {
    switch(itemType) {
      case 'hotel': return 'per night';
      case 'tour': return 'per person';
      case 'car': return 'per day';
      case 'bike': return 'per day';
      case 'flight': return 'per person';
      default: return '';
    }
  };
  
  // Get highlights based on item type
  const getHighlights = () => {
    switch(itemType) {
      case 'hotel':
        return [
          { icon: <FaBed />, text: 'Comfortable rooms' },
          { icon: <FaUtensils />, text: 'Restaurant' },
          { icon: <FaWifi />, text: 'Free Wi-Fi' },
          { icon: <FaSpa />, text: 'Spa services' },
          { icon: <FaSwimmingPool />, text: 'Swimming pool' }
        ];
      case 'destination':
        return [
          { icon: <FaPlane />, text: 'Flight connectivity' },
          { icon: <FaHotel />, text: 'Quality accommodations' },
          { icon: <FaCar />, text: 'Local transportation' },
          { icon: <FaUtensils />, text: 'Local cuisine' },
          { icon: <FaMapMarkerAlt />, text: 'Tourist attractions' }
        ];
      case 'tour':
        return [
          { icon: <FaRoute />, text: 'Guided tours' },
          { icon: <FaHotel />, text: 'Accommodation included' },
          { icon: <FaUtensils />, text: 'Meals provided' },
          { icon: <FaCar />, text: 'Transportation' },
          { icon: <FaUsers />, text: 'Expert guides' }
        ];
      case 'adventure':
        return [
          { icon: <FaRoute />, text: 'Expert guides' },
          { icon: <FaUsers />, text: `Group size: ${item.groupSize || '4-12'}` },
          { icon: <FaClock />, text: `${item.duration} ${item.durationUnit}` },
          { icon: <FaUtensils />, text: 'Meals included' },
          { icon: <FaInfoCircle />, text: `Difficulty: ${item.difficulty || 'Moderate'}` }
        ];
      case 'car':
        return [
          { icon: <FaCar />, text: item.type || 'Luxury vehicle' },
          { icon: <FaUsers />, text: `${item.seats || 4} Seats` },
          { icon: <FaClock />, text: 'Unlimited mileage' },
          { icon: <FaWifi />, text: 'Free cancellation' },
          { icon: <FaInfoCircle />, text: 'Insurance included' }
        ];
      case 'bike':
        return [
          { icon: <FaBiking />, text: item.type || 'Premium bike' },
          { icon: <FaClock />, text: 'Unlimited mileage' },
          { icon: <FaMoneyBillWave />, text: 'Security deposit required' },
          { icon: <FaWifi />, text: 'Free cancellation' },
          { icon: <FaInfoCircle />, text: 'Insurance included' }
        ];
      case 'flight':
        return [
          { icon: <FaPlane />, text: item.airline || 'Premium airline' },
          { icon: <FaClock />, text: item.duration || 'Direct flight' },
          { icon: <FaUsers />, text: 'Additional baggage options' },
          { icon: <FaUtensils />, text: 'In-flight meals' },
          { icon: <FaWifi />, text: 'Wi-Fi available' }
        ];
      default:
        return [
          { icon: <FaStar />, text: 'Premium quality' },
          { icon: <FaMoneyBillWave />, text: 'Best price guaranteed' },
          { icon: <FaWifi />, text: 'Customer support' },
          { icon: <FaCheckCircle />, text: 'Verified provider' },
          { icon: <FaInfoCircle />, text: 'Detailed information' }
        ];
    }
  };
  
  if (!item) return null;
  
  return (
    <div
      className="fixed inset-0 z-[150] overflow-y-auto bg-black/80 backdrop-blur-sm modal-overlay"
      onClick={(e) => {
        if ((e.target as HTMLElement).classList.contains('modal-overlay')) onClose();
      }}
    >
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div 
          className="relative bg-gray-50 w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl transform"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute right-4 top-4 z-[70] bg-black/50 p-2 rounded-full hover:bg-black/70 transition text-white"
          >
            <FaTimes className="w-5 h-5" />
          </button>

          <div className="relative w-full" style={{ height: '50vh', maxHeight: '500px', overflow: 'hidden' }}>
            <div className={`absolute inset-0 bg-gray-300 ${imageLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500 ease-in-out flex items-center justify-center`}>
              <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            </div>
            
            <img
              src={getItemImage()}
              alt={getItemTitle()}
              className={`w-full h-full object-cover ${imageLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 ease-in-out`}
              onLoad={handleImageLoad}
            />
            
            {/* Gradient overlays for smooth blending */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent h-[85%] translate-y-[35%]" />
            
            {/* Content overlay */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 flex flex-col justify-end" 
                 style={{ 
                   background: 'linear-gradient(to bottom, transparent, rgba(249, 250, 251, 0.8) 30%, rgba(249, 250, 251, 0.95) 70%, rgb(249, 250, 251))',
                   backdropFilter: 'blur(2px)'
                 }}>
              <div className="px-8 pb-10 pt-20">
                <h2 className="text-3xl font-bold mb-4 text-gray-900">{getItemTitle()}</h2>
                <div className="flex items-center gap-3 mb-6">
                  <button
                    onClick={handleBookNow}
                    className="bg-black text-white py-2 px-8 rounded-lg flex items-center gap-2 hover:bg-gray-900 transition font-medium"
                  >
                    Book Now
                  </button>

                  {item.location && (
                    <button className="bg-white/90 text-gray-900 py-2 px-8 rounded-lg flex items-center gap-2 hover:bg-white transition backdrop-blur-sm border border-gray-200">
                      <FaMapMarkerAlt className="w-4 h-4" />
                      View Map
                    </button>
                  )}
                </div>

                <div className="text-sm text-gray-600 flex items-center flex-wrap gap-4">
                  {item.location && (
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-black" />
                      {item.location}
                    </span>
                  )}
                  {itemType === 'hotel' && item.rating && (
                    <span className="text-black font-semibold flex items-center">
                      {Array(Math.floor(item.rating || 0)).fill(0).map((_, i) => (
                        <FaStar key={i} className="text-yellow-500 mr-1" />
                      ))}
                      {item.rating} Rating
                    </span>
                  )}
                  {item.duration && (
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="text-black" />
                      {item.duration}
                    </span>
                  )}
                  {item.guests && (
                    <span className="flex items-center gap-1">
                      <FaUsers className="text-black" />
                      Max {item.guests} guests
                    </span>
                  )}
                  {itemType === 'car' && item.seats && (
                    <span className="flex items-center gap-1">
                      <FaUsers className="text-black" />
                      {item.seats} Seats
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute top-4 right-16 z-50">
              <span className="px-3 py-1 text-sm font-semibold text-white bg-black rounded-full uppercase">
                {itemType}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-2">
                <p className="text-gray-700 mb-4">
                  {item.description || item.desc || 
                   (itemType === 'hotel' ? "Experience luxury and comfort in this amazing hotel with top-notch amenities and excellent service." :
                    itemType === 'destination' ? "Experience the beauty and wonder of this amazing destination. With breathtaking views and unforgettable experiences." : 
                    itemType === 'tour' ? "Join this incredible tour for an unforgettable adventure with expert guides and amazing experiences." : 
                    itemType === 'car' ? "Enjoy the freedom of the road with this excellent vehicle, perfect for your journey." :
                    itemType === 'bike' ? "Experience the thrill of the open road with this premium bike rental." :
                    "Discover the perfect option for your travel needs with our premium services.")}
                </p>
                
                {(item.price || item.basePrice) && (
                  <div className="mt-4 bg-gray-100 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Price starts from</span>
                      <span className="text-3xl font-bold">{getDisplayPrice()}</span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1 text-right">{getPriceLabel()}</div>
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-lg mb-2">Highlights</h3>
                  <ul className="space-y-1">
                    {getHighlights().map((highlight, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-black">{highlight.icon}</span> {highlight.text}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button
                  onClick={handleBookNow}
                  className="w-full bg-black text-white py-3 px-6 rounded-md hover:bg-gray-900 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemModal; 