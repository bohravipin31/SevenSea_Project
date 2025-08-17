import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaPlane, FaHotel, FaRoute, FaMapMarkerAlt, FaChevronLeft, FaChevronRight, FaBed, FaSwimmingPool, FaCoffee, FaConciergeBell, FaSpa, FaWifi, FaParking, FaUmbrella, FaCar, FaUtensils, FaGlobeAmericas, FaCompass, FaPassport, FaTicketAlt, FaCloudSun, FaShip, FaCamera, FaMapMarked, FaPaperPlane, FaMapPin, FaGlassMartiniAlt, FaCalendarAlt } from 'react-icons/fa';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCurrency } from '../context/CurrencyContext';
import TrustBenefits from '../components/TrustBenefits';
import IndiaDestinations from '../components/IndiaDestinations';
import FeaturedDestinations from '../components/FeaturedDestinations';
import FamousHotelStays from '../components/FamousHotelStays';
import { motion } from 'framer-motion';
import { getHeroImages } from '../utils/heroImages';
import ItemModal from '../components/ItemModal';
import { useLanguage } from '../context/LanguageContext';
import TranslatedText from '../components/TranslatedText';
import { toast } from 'react-hot-toast';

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
      className={`absolute ${position} ${sizeClasses[size]} text-gray-400 opacity-30 z-0`}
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

const Home = () => {
  const [searchType, setSearchType] = useState('flights');
  const [offset, setOffset] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const parallaxRef = useRef<HTMLDivElement>(null);
  
  // Add state for modal
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState<'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight'>('destination');
  const navigate = useNavigate();

  // Currency context
  const { currency, rates } = useCurrency();

  // Get hero images from our utility
  const heroImages = getHeroImages('home');
  
  // Remove unused language context
  // const { language, translate } = useLanguage();

  // Add validation state for each section
  const [flightErrors, setFlightErrors] = useState({
    from: '',
    to: '',
    departureDate: '',
    returnDate: ''
  });

  const [hotelErrors, setHotelErrors] = useState({
    location: '',
    checkInDate: '',
    checkOutDate: ''
  });

  const [tourErrors, setTourErrors] = useState({
    destination: '',
    date: ''
  });

  // Add search form states
  const [flightSearch, setFlightSearch] = useState({
    from: '',
    to: '',
    departureDate: null as Date | null,
    returnDate: null as Date | null,
    tripType: 'roundtrip' as 'oneway' | 'roundtrip'
  });

  const [hotelSearch, setHotelSearch] = useState({
    location: '',
    checkInDate: null as Date | null,
    checkOutDate: null as Date | null,
    guests: 2,
    rooms: 1
  });

  const [tourSearch, setTourSearch] = useState({
    destination: '',
    date: null as Date | null,
    guests: 2
  });

  // Handler for explore button
  const handleExplore = (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => {
    setSelectedItem(item);
    setModalType(type);
    setShowModal(true);
  };
  
  // Handler for direct book now button
  const handleBookNow = (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => {
    // Create a booking data object similar to what Checkout expects
    let bookingData;
    
    switch(type) {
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
          type,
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
    }
    
    // Store the booking data in localStorage for the checkout page
    localStorage.setItem('selectedItem', JSON.stringify(bookingData));
    
    // Navigate to checkout page with the item details
    navigate('/checkout', { 
      state: { 
        itemId: item.id, 
        itemDetails: bookingData, 
        itemType: type 
      } 
    });
  };

  // Helper to convert EUR price string to selected currency
  const convertPrice = (eurPriceStr: string) => {
    // Extract numeric value from e.g. '€599'
    const match = eurPriceStr.match(/([\d,.]+)/);
    if (!match) return eurPriceStr;
    const base = parseFloat(match[1].replace(/,/g, ''));
    // Assume EUR as base for demo destinations
    const eurToInr = rates['INR'] && rates['EUR'] ? rates[currency.code] / rates['EUR'] : 1;
    const converted = Math.round(base * eurToInr);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  // Image slideshow effect with automatic transitions
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Update search type handler
  const handleSearchTypeChange = (type: string) => {
    setSearchType(type);
    // Reset errors when switching search types
    setFlightErrors({ from: '', to: '', departureDate: '', returnDate: '' });
    setHotelErrors({ location: '', checkInDate: '', checkOutDate: '' });
    setTourErrors({ destination: '', date: '' });
  };

  const renderSearchForm = () => {
    switch (searchType) {
      case 'flights':
        return (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="From" as="span" />
              </label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="New York, Los Angeles, etc."
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="To" as="span" />
              </label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="London, Paris, Tokyo, etc."
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Departure" as="span" />
              </label>
              <div className="relative datepicker-container">
                <DatePicker
                  selected={startDate}
                  onChange={(date: Date | null) => setStartDate(date)}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  placeholderText="Select departure"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Return" as="span" />
              </label>
              <div className="relative datepicker-container">
                <DatePicker
                  selected={endDate}
                  onChange={(date: Date | null) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate}
                  placeholderText="Select return"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>
        );
      case 'hotels':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Destination" as="span" />
              </label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Check-in" as="span" />
              </label>
              <div className="relative datepicker-container">
                <DatePicker
                  selected={startDate}
                  onChange={(date: Date | null) => setStartDate(date)}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  placeholderText="Select check-in date"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Check-out" as="span" />
              </label>
              <div className="relative datepicker-container">
                <DatePicker
                  selected={endDate}
                  onChange={(date: Date | null) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate}
                  placeholderText="Select check-out date"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>
        );
      case 'tours':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Destination" as="span" />
              </label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Where do you want to explore?"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Start Date" as="span" />
              </label>
              <div className="relative datepicker-container">
                <DatePicker
                  selected={startDate}
                  onChange={(date: Date | null) => setStartDate(date)}
                  placeholderText="When do you want to go?"
                  className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                />
                <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">
                <TranslatedText text="Duration" as="span" />
              </label>
              <div className="relative">
                <select className="w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md appearance-none">
                  <option><TranslatedText text="Any duration" as="span" /></option>
                  <option><TranslatedText text="1-3 days" as="span" /></option>
                  <option><TranslatedText text="4-7 days" as="span" /></option>
                  <option><TranslatedText text="1-2 weeks" as="span" /></option>
                  <option><TranslatedText text="2+ weeks" as="span" /></option>
                </select>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Validation functions for each section
  const validateFlightForm = () => {
    const errors = {
      from: '',
      to: '',
      departureDate: '',
      returnDate: ''
    };
    let isValid = true;

    if (!flightSearch.from.trim()) {
      errors.from = 'Please enter departure city';
      isValid = false;
    }
    if (!flightSearch.to.trim()) {
      errors.to = 'Please enter arrival city';
      isValid = false;
    }
    if (!flightSearch.departureDate) {
      errors.departureDate = 'Please select departure date';
      isValid = false;
    }
    if (flightSearch.tripType === 'roundtrip' && !flightSearch.returnDate) {
      errors.returnDate = 'Please select return date';
      isValid = false;
    }

    setFlightErrors(errors);
    return isValid;
  };

  const validateHotelForm = () => {
    const errors = {
      location: '',
      checkInDate: '',
      checkOutDate: ''
    };
    let isValid = true;

    if (!hotelSearch.location.trim()) {
      errors.location = 'Please enter a destination';
      isValid = false;
    }
    if (!hotelSearch.checkInDate) {
      errors.checkInDate = 'Please select check-in date';
      isValid = false;
    }
    if (!hotelSearch.checkOutDate) {
      errors.checkOutDate = 'Please select check-out date';
      isValid = false;
    }

    setHotelErrors(errors);
    return isValid;
  };

  const validateTourForm = () => {
    const errors = {
      destination: '',
      date: ''
    };
    let isValid = true;

    if (!tourSearch.destination.trim()) {
      errors.destination = 'Please enter a destination';
      isValid = false;
    }
    if (!tourSearch.date) {
      errors.date = 'Please select a date';
      isValid = false;
    }

    setTourErrors(errors);
    return isValid;
  };

  // Update search handlers
  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateFlightForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Rest of the existing flight search logic...
  };

  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateHotelForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Rest of the existing hotel search logic...
  };

  const handleTourSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateTourForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Rest of the existing tour search logic...
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax Effect and Automatic Slideshow */}
      <div className="relative h-screen overflow-hidden">
        {/* Slideshow background images with fade transition */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            ref={index === currentSlide ? parallaxRef : null}
            className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-2000"
            style={{
              backgroundImage: `url("${image}")`,
              opacity: currentSlide === index ? 1 : 0,
              transform: currentSlide === index ? `translateY(${offset * 0.5}px)` : 'translateY(0)',
              height: '120%',
              top: '-10%',
              transition: 'opacity 2s ease-in-out'
            }}
          />
        ))}
        
        {/* Main gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-transparent z-10" />
        
        {/* Single optimized blending layer - starting from lower point */}
        <div 
          className="absolute inset-x-0 bottom-0 z-20" 
          style={{
            height: '30%',
            background: 'linear-gradient(to bottom, transparent 30%, rgba(248, 250, 252, 0.3) 60%, rgba(248, 250, 252, 0.95) 95%, rgb(248, 250, 252))',
            backdropFilter: 'blur(1px)'
          }}
        />

        {/* Triple layer approach to ensure absolutely seamless transition */}
        <div className="absolute inset-x-0 bottom-0 z-25 h-[2px] bg-gradient-to-b from-transparent to-[rgb(248,250,252)] opacity-90" />
        <div className="absolute inset-x-0 bottom-[-1px] z-30 h-[3px] bg-[rgb(248,250,252)] opacity-95" />
        <div className="absolute inset-x-0 bottom-[-3px] z-35 h-[5px] bg-[rgb(248,250,252)]" />

        {/* Slide indicators */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                currentSlide === index ? 'w-8 bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="relative z-20 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-wide mb-6"
            style={{ 
              transform: `translateY(${offset * -0.2}px)`,
              opacity: 1 - (offset * 0.002)
            }}
          >
            <TranslatedText text="Discover Your World" as="span" />
          </h1>
          <p 
            className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light"
            style={{ 
              transform: `translateY(${offset * -0.1}px)`,
              opacity: 1 - (offset * 0.003)
            }}
          >
            <TranslatedText text="Explore destinations, find the perfect journey, and create unforgettable memories" as="span" />
          </p>
        </div>
      </div>

      {/* Search Section with improved blending and more modern UI */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-32 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-visible backdrop-blur-xl">
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex flex-wrap gap-2 md:gap-0 md:space-x-1">
              <button
                className={`px-6 py-3 text-sm font-medium uppercase tracking-wide transition-all duration-300 flex items-center rounded-md ${
                  searchType === 'flights'
                    ? 'bg-black text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => handleSearchTypeChange('flights')}
              >
                <FaPlane className="mr-2" /> <TranslatedText text="Flights" as="span" />
              </button>
              <button
                className={`px-6 py-3 text-sm font-medium uppercase tracking-wide transition-all duration-300 flex items-center rounded-md ${
                  searchType === 'hotels'
                    ? 'bg-black text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => handleSearchTypeChange('hotels')}
              >
                <FaHotel className="mr-2" /> <TranslatedText text="Hotels" as="span" />
              </button>
              <button
                className={`px-6 py-3 text-sm font-medium uppercase tracking-wide transition-all duration-300 flex items-center rounded-md ${
                  searchType === 'tours'
                    ? 'bg-black text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => handleSearchTypeChange('tours')}
              >
                <FaRoute className="mr-2" /> <TranslatedText text="Tours" as="span" />
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {searchType === 'flights' && (
              <form onSubmit={handleFlightSearch}>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="From" as="span" />
                    </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="City or Airport"
                        className={`pl-10 w-full border ${flightErrors.from ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                        value={flightSearch.from}
                        onChange={(e) => {
                          setFlightSearch(prev => ({ ...prev, from: e.target.value }));
                          if (flightErrors.from) {
                            setFlightErrors(prev => ({ ...prev, from: '' }));
                          }
                        }}
                      />
                      {flightErrors.from && (
                        <p className="mt-1 text-sm text-red-600">{flightErrors.from}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="To" as="span" />
                    </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="City or Airport"
                        className={`pl-10 w-full border ${flightErrors.to ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                        value={flightSearch.to}
                        onChange={(e) => {
                          setFlightSearch(prev => ({ ...prev, to: e.target.value }));
                          if (flightErrors.to) {
                            setFlightErrors(prev => ({ ...prev, to: '' }));
                          }
                        }}
                      />
                      {flightErrors.to && (
                        <p className="mt-1 text-sm text-red-600">{flightErrors.to}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Departure" as="span" />
                    </label>
                    <div className="relative datepicker-container">
                      <DatePicker
                        selected={flightSearch.departureDate}
                        onChange={(date: Date | null) => setFlightSearch(prev => ({ ...prev, departureDate: date }))}
                        selectsStart
                        startDate={flightSearch.departureDate}
                        endDate={flightSearch.returnDate}
                        placeholderText="Select departure"
                        className={`pl-10 w-full border ${flightErrors.departureDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {flightErrors.departureDate && (
                      <p className="mt-1 text-sm text-red-600">{flightErrors.departureDate}</p>
                    )}
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Return" as="span" />
                    </label>
                    <div className="relative datepicker-container">
                      <DatePicker
                        selected={flightSearch.returnDate}
                        onChange={(date: Date | null) => setFlightSearch(prev => ({ ...prev, returnDate: date }))}
                        selectsEnd
                        startDate={flightSearch.departureDate}
                        endDate={flightSearch.returnDate}
                        minDate={flightSearch.departureDate}
                        placeholderText="Select return"
                        className={`pl-10 w-full border ${flightErrors.returnDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {flightErrors.returnDate && (
                      <p className="mt-1 text-sm text-red-600">{flightErrors.returnDate}</p>
                    )}
                  </div>
                </div>
                <div className="mt-6 text-right">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-black text-white text-sm uppercase tracking-wide font-medium flex items-center hover:bg-gray-900 transition-colors ml-auto rounded-md shadow-md hover:shadow-lg"
                  >
                    <FaSearch className="mr-2" /> <TranslatedText text="Search" as="span" />
                  </button>
                </div>
              </form>
            )}

            {searchType === 'hotels' && (
              <form onSubmit={handleHotelSearch}>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Destination" as="span" />
                    </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Where are you going?"
                        className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                      />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Check-in" as="span" />
                    </label>
                    <div className="relative datepicker-container">
                      <DatePicker
                        selected={startDate}
                        onChange={(date: Date | null) => setStartDate(date)}
                        selectsStart
                        startDate={startDate}
                        endDate={endDate}
                        placeholderText="Select check-in date"
                        className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Check-out" as="span" />
                    </label>
                    <div className="relative datepicker-container">
                      <DatePicker
                        selected={endDate}
                        onChange={(date: Date | null) => setEndDate(date)}
                        selectsEnd
                        startDate={startDate}
                        endDate={endDate}
                        minDate={startDate}
                        placeholderText="Select check-out date"
                        className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-right">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-black text-white text-sm uppercase tracking-wide font-medium flex items-center hover:bg-gray-900 transition-colors ml-auto rounded-md shadow-md hover:shadow-lg"
                  >
                    <FaSearch className="mr-2" /> <TranslatedText text="Search" as="span" />
                  </button>
                </div>
              </form>
            )}

            {searchType === 'tours' && (
              <form onSubmit={handleTourSearch}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Destination" as="span" />
                    </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Where do you want to explore?"
                        className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                      />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Start Date" as="span" />
                    </label>
                    <div className="relative datepicker-container">
                      <DatePicker
                        selected={startDate}
                        onChange={(date: Date | null) => setStartDate(date)}
                        placeholderText="When do you want to go?"
                        className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Duration" as="span" />
                    </label>
                    <div className="relative">
                      <select className="w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md appearance-none">
                        <option><TranslatedText text="Any duration" as="span" /></option>
                        <option><TranslatedText text="1-3 days" as="span" /></option>
                        <option><TranslatedText text="4-7 days" as="span" /></option>
                        <option><TranslatedText text="1-2 weeks" as="span" /></option>
                        <option><TranslatedText text="2+ weeks" as="span" /></option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-right">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-black text-white text-sm uppercase tracking-wide font-medium flex items-center hover:bg-gray-900 transition-colors ml-auto rounded-md shadow-md hover:shadow-lg"
                  >
                    <FaSearch className="mr-2" /> <TranslatedText text="Search" as="span" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Add the relative container for floating elements */}
      <div className="relative">
        {/* Floating decorative elements */}
        <FloatingElement icon={FaHotel} delay={0} size="lg" position="top-10 left-10" />
        <FloatingElement icon={FaBed} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaSwimmingPool} delay={2} size="lg" position="top-[300px] left-20" />
        <FloatingElement icon={FaCoffee} delay={3} size="sm" position="top-[200px] right-10" />
        <FloatingElement icon={FaConciergeBell} delay={4} size="md" position="top-60 left-[5%]" />
        <FloatingElement icon={FaParking} delay={5} size="sm" position="top-[500px] left-[15%]" />
        <FloatingElement icon={FaWifi} delay={6} size="md" position="top-[200px] right-[10%]" />
        <FloatingElement icon={FaSpa} delay={7} size="lg" position="top-[600px] right-[5%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={8} size="md" position="top-[300px] left-[25%]" />
        <FloatingElement icon={FaGlassMartiniAlt} delay={9} size="sm" position="top-[450px] right-[25%]" />
        
        {/* Add more floating elements to fill the empty spaces */}
        <FloatingElement icon={FaUmbrella} delay={1.5} size="sm" position="top-[150px] left-[35%]" />
        <FloatingElement icon={FaUtensils} delay={2.5} size="md" position="top-[250px] right-[35%]" />
        <FloatingElement icon={FaCar} delay={3.5} size="sm" position="top-[350px] left-[40%]" />
        <FloatingElement icon={FaShip} delay={4.5} size="lg" position="top-[450px] right-[30%]" />
        <FloatingElement icon={FaPassport} delay={5.5} size="sm" position="top-[350px] left-[50%]" />
        <FloatingElement icon={FaCamera} delay={6.5} size="md" position="top-[500px] right-[40%]" />
        <FloatingElement icon={FaSearch} delay={7.5} size="sm" position="top-[550px] left-[45%]" />
        <FloatingElement icon={FaMapMarked} delay={8.5} size="md" position="top-[650px] right-[45%]" />
        <FloatingElement icon={FaPaperPlane} delay={9.5} size="lg" position="top-[750px] left-[10%]" />
        
        {/* Fill in the middle sections */}
        <FloatingElement icon={FaMapPin} delay={1.2} size="sm" position="top-[180px] left-[18%]" />
        <FloatingElement icon={FaPlane} delay={2.2} size="md" position="top-[280px] right-[18%]" />
        <FloatingElement icon={FaTicketAlt} delay={3.2} size="sm" position="top-[380px] left-[48%]" />
        <FloatingElement icon={FaCompass} delay={4.2} size="lg" position="top-[480px] right-[48%]" />
        <FloatingElement icon={FaBed} delay={5.2} size="sm" position="top-[580px] left-[38%]" />
        <FloatingElement icon={FaHotel} delay={6.2} size="md" position="top-[680px] right-[52%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={7.2} size="sm" position="top-[820px] left-[42%]" />
        <FloatingElement icon={FaPassport} delay={8.2} size="md" position="top-[920px] right-[22%]" />
        <FloatingElement icon={FaCloudSun} delay={9.2} size="sm" position="top-[1020px] left-[22%]" />
        <FloatingElement icon={FaSwimmingPool} delay={10.2} size="lg" position="top-[1120px] right-[32%]" />
        
        {/* Trust & Benefits Section with relative z-index */}
        <div className="relative z-10">
          <TrustBenefits />
        </div>
        
        {/* India Destinations Section with relative z-index */}
        <div className="relative z-10">
          <IndiaDestinations onExplore={handleExplore} onBookNow={handleBookNow} />
        </div>
        
        {/* Famous Hotel Stays Section with relative z-index */}
        <div className="relative z-10">
          <FamousHotelStays onExplore={handleExplore} onBookNow={handleBookNow} />
        </div>
        
        {/* Featured Destinations Section with relative z-index */}
        <div className="relative z-10">
          <FeaturedDestinations onExplore={handleExplore} onBookNow={handleBookNow} />
        </div>
        
        {/* Add more floating elements to fill the space before footer */}
        <FloatingElement icon={FaHotel} delay={0.7} size="md" position="top-[1300px] left-[15%]" />
        <FloatingElement icon={FaBed} delay={1.7} size="sm" position="top-[1350px] right-[20%]" />
        <FloatingElement icon={FaSwimmingPool} delay={2.7} size="lg" position="top-[1400px] left-[30%]" />
        <FloatingElement icon={FaCoffee} delay={3.7} size="sm" position="top-[1450px] right-[35%]" />
        <FloatingElement icon={FaWifi} delay={4.7} size="md" position="top-[1500px] left-[25%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={5.7} size="lg" position="top-[1550px] right-[15%]" />
        <FloatingElement icon={FaUmbrella} delay={6.7} size="sm" position="top-[1600px] left-[40%]" />
        <FloatingElement icon={FaCar} delay={7.7} size="md" position="top-[1650px] right-[25%]" />
        <FloatingElement icon={FaTicketAlt} delay={8.7} size="sm" position="top-[1700px] left-[20%]" />
        <FloatingElement icon={FaShip} delay={9.7} size="lg" position="top-[1750px] right-[30%]" />
        <FloatingElement icon={FaMapMarked} delay={1.8} size="md" position="top-[1800px] left-[10%]" />
        <FloatingElement icon={FaPassport} delay={2.8} size="sm" position="top-[1850px] right-[10%]" />
        <FloatingElement icon={FaPlane} delay={3.8} size="lg" position="top-[1900px] left-[35%]" />
        <FloatingElement icon={FaHotel} delay={4.8} size="md" position="top-[1950px] right-[40%]" />
        <FloatingElement icon={FaGlassMartiniAlt} delay={5.8} size="sm" position="top-[2000px] left-[45%]" />
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-b from-gray-900 to-black text-white py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-light mb-4">Never Miss An Offer</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10">
            Subscribe to our newsletter and be the first to receive exclusive deals, travel tips, and inspiration for your next journey.
          </p>
          <div className="flex flex-col md:flex-row max-w-lg mx-auto space-y-4 md:space-y-0 md:space-x-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow py-3 px-4 outline-none focus:ring-2 focus:ring-white bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-md"
            />
            <button className="py-3 px-8 bg-white text-gray-900 text-sm uppercase tracking-wide font-medium hover:bg-gray-200 transition-colors rounded-md">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Item Modal */}
      {showModal && selectedItem && (
        <ItemModal
          item={selectedItem}
          itemType={modalType}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Add custom styles for the date picker */}
      <style>
        {`
          .datepicker-container {
            position: relative;
          }

          .react-datepicker-wrapper {
            width: 100%;
          }

          .react-datepicker__input-container {
            width: 100%;
          }

          .react-datepicker-popper {
            z-index: 9999 !important;
          }

          .react-datepicker {
            font-family: inherit;
            border-radius: 0.5rem;
            border: 1px solid #e5e7eb;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          }

          .react-datepicker__triangle {
            display: none;
          }

          .react-datepicker__header {
            background-color: #f9fafb;
            border-bottom: 1px solid #e5e7eb;
            border-top-left-radius: 0.5rem;
            border-top-right-radius: 0.5rem;
            padding-top: 0.5rem;
          }

          .react-datepicker__month {
            margin: 0.4rem;
          }

          .react-datepicker__day-name,
          .react-datepicker__day {
            width: 1.9rem;
            line-height: 1.9rem;
            margin: 0.166rem;
          }

          .react-datepicker__day--selected {
            background-color: #000 !important;
            color: white !important;
          }

          .react-datepicker__day--keyboard-selected {
            background-color: rgba(0, 0, 0, 0.5) !important;
            color: white !important;
          }

          .react-datepicker__day:hover {
            background-color: rgba(0, 0, 0, 0.1) !important;
          }

          .react-datepicker__current-month {
            font-size: 1rem;
            padding: 0.3rem 0;
          }
        `}
      </style>
    </div>
  );
};

export default Home;