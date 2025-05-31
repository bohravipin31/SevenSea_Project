import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaFilter, FaSortAmountDown, FaStar, FaWifi, FaParking, FaSwimmingPool, FaCoffee, FaConciergeBell, FaHotel, FaBed, FaUmbrella, FaCar, FaUtensils, FaGlobeAmericas, FaCompass, FaPassport, FaTicketAlt, FaCloudSun, FaShip, FaCamera, FaSearch as FaSearchIcon, FaWifi as FaWifiAlt, FaMapMarked, FaPaperPlane, FaMapPin, FaSpa, FaGlassMartiniAlt } from 'react-icons/fa';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCurrency } from '../context/CurrencyContext';
import { motion } from 'framer-motion';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../range-slider-overrides.css';
import { getHeroImage } from '../utils/heroImages';
import ItemModal from '../components/ItemModal';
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

// Mock data for hotels
const MOCK_HOTELS = [
  {
    id: 'hot001',
    name: 'Grand Hyatt Mumbai',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000',
    location: 'Mumbai, India',
    rating: 5,
    reviews: 1245,
    price: 12500,
    currency: 'INR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Luxurious 5-star hotel with world-class amenities and spacious rooms in the heart of Mumbai.',
    distance: '1.2 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: true,
    roomsLeft: 3,
  },
  {
    id: 'hot002',
    name: 'The Oberoi New Delhi',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000',
    location: 'New Delhi, India',
    rating: 5,
    reviews: 958,
    price: 18900,
    currency: 'INR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Iconic luxury hotel offering breathtaking views of Delhi\'s monuments and exceptional service.',
    distance: '0.5 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: true,
    roomsLeft: 5,
  },
  {
    id: 'hot003',
    name: 'Taj Lake Palace',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000',
    location: 'Udaipur, India',
    rating: 5,
    reviews: 1456,
    price: 32000,
    currency: 'INR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Stunning heritage hotel floating on Lake Pichola with panoramic views of Udaipur.',
    distance: '4 km from city center',
    freeCancel: true,
    prepayment: true,
    breakfast: true,
    roomsLeft: 2,
  },
  {
    id: 'hot004',
    name: 'The Ritz-Carlton',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1000',
    location: 'London, UK',
    rating: 5,
    reviews: 2103,
    price: 499,
    currency: 'EUR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Iconic luxury hotel in the heart of London with legendary service and elegant rooms.',
    distance: '0.3 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: true,
    roomsLeft: 4,
  },
  {
    id: 'hot005',
    name: 'Marina Bay Sands',
    image: 'https://images.unsplash.com/photo-1601000785686-c45240e25f25?q=80&w=1000',
    location: 'Singapore',
    rating: 5,
    reviews: 3245,
    price: 599,
    currency: 'EUR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Iconic hotel featuring the world\'s largest rooftop infinity pool with stunning city views.',
    distance: '1.5 km from city center',
    freeCancel: false,
    prepayment: true,
    breakfast: true,
    roomsLeft: 8,
  },
  {
    id: 'hot006',
    name: 'Four Seasons Hotel',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000',
    location: 'Paris, France',
    rating: 5,
    reviews: 1789,
    price: 749,
    currency: 'EUR',
    perNight: true,
    amenities: ['wifi', 'pool', 'spa', 'parking', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Elegant luxury hotel offering stunning views of the Eiffel Tower and exceptional service.',
    distance: '0.8 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: true,
    roomsLeft: 6,
  },
  {
    id: 'hot007',
    name: 'Hilton Garden Inn',
    image: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=1000',
    location: 'Amsterdam, Netherlands',
    rating: 4,
    reviews: 876,
    price: 199,
    currency: 'EUR',
    perNight: true,
    amenities: ['wifi', 'restaurant', 'bar', 'gym', 'room-service'],
    description: 'Modern and comfortable hotel with convenient location in the vibrant city of Amsterdam.',
    distance: '1.7 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: false,
    roomsLeft: 12,
  },
  {
    id: 'hot008',
    name: 'Courtyard by Marriott',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1000',
    location: 'New York, USA',
    rating: 4,
    reviews: 1023,
    price: 299,
    currency: 'EUR',
    perNight: true,
    amenities: ['wifi', 'restaurant', 'gym', 'room-service'],
    description: 'Contemporary hotel offering comfortable rooms and convenient location in the heart of Manhattan.',
    distance: '2.1 km from city center',
    freeCancel: true,
    prepayment: false,
    breakfast: false,
    roomsLeft: 9,
  },
];

const Hotels = () => {
  const [checkInDate, setCheckInDate] = useState<Date | null>(new Date());
  const [checkOutDate, setCheckOutDate] = useState<Date | null>(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000));
  const [location, setLocation] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [hotels, setHotels] = useState(MOCK_HOTELS);
  const [filteredHotels, setFilteredHotels] = useState(MOCK_HOTELS);
  const [sortBy, setSortBy] = useState('recommended');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [starRating, setStarRating] = useState<number[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(true);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);

  const { currency, rates } = useCurrency();

  const popularDestinations = [
    'Mumbai, India',
    'New Delhi, India',
    'London, UK',
    'Paris, France',
    'New York, USA',
    'Singapore',
  ];

  // Add validation state
  const [formErrors, setFormErrors] = useState({
    location: '',
    checkInDate: '',
    checkOutDate: ''
  });

  // Add validation function
  const validateForm = () => {
    const errors = {
      location: '',
      checkInDate: '',
      checkOutDate: ''
    };
    let isValid = true;

    if (!location.trim()) {
      errors.location = 'Please enter a destination';
      isValid = false;
    }
    if (!checkInDate) {
      errors.checkInDate = 'Please select check-in date';
      isValid = false;
    }
    if (!checkOutDate) {
      errors.checkOutDate = 'Please select check-out date';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  // Convert price to selected currency
  const convertPrice = (price: number, baseCurrency: string) => {
    // If no rates available yet, or same currency, return original
    if (!rates[currency.code] || !rates[baseCurrency]) {
      return `${currency.symbol}${price.toLocaleString()}`;
    }
    
    let convertedPrice;
    if (baseCurrency === 'EUR') {
      // Convert EUR to selected currency
      convertedPrice = price * (rates[currency.code] / rates['EUR']);
    } else if (baseCurrency === 'INR') {
      // Convert INR to selected currency
      convertedPrice = price * (rates[currency.code] / rates['INR']);
    } else {
      // Fallback
      convertedPrice = price;
    }
    
    return `${currency.symbol}${Math.round(convertedPrice).toLocaleString()}`;
  };

  // Run on initial load to sort hotels
  useEffect(() => {
    handleSort('recommended');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let results = [...MOCK_HOTELS];
      
      // Apply filtering based on search params (just for demo)
      if (location) {
        results = results.filter(hotel => 
          hotel.location.toLowerCase().includes(location.toLowerCase())
        );
      }
      
      setFilteredHotels(results);
      setHotels(results);
      setSearchPerformed(true);
      setLoading(false);
    }, 1000);
  };

  const handleSort = (type: string) => {
    setSortBy(type);
    let sorted = [...filteredHotels];
    
    switch (type) {
      case 'price-low':
        sorted.sort((a, b) => {
          const aPrice = a.currency === 'EUR' ? a.price * (rates['INR'] / rates['EUR']) : a.price;
          const bPrice = b.currency === 'EUR' ? b.price * (rates['INR'] / rates['EUR']) : b.price;
          return aPrice - bPrice;
        });
        break;
      case 'price-high':
        sorted.sort((a, b) => {
          const aPrice = a.currency === 'EUR' ? a.price * (rates['INR'] / rates['EUR']) : a.price;
          const bPrice = b.currency === 'EUR' ? b.price * (rates['INR'] / rates['EUR']) : b.price;
          return bPrice - aPrice;
        });
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'recommended':
      default:
        // Combination of rating, reviews and distance
        sorted.sort((a, b) => {
          const aScore = a.rating * 10 + a.reviews / 100 - parseFloat(a.distance.split(' ')[0]);
          const bScore = b.rating * 10 + b.reviews / 100 - parseFloat(b.distance.split(' ')[0]);
          return bScore - aScore;
        });
        break;
    }
    
    setFilteredHotels(sorted);
  };

  const handleStarRatingFilter = (rating: number) => {
    const updatedRatings = [...starRating];
    
    if (updatedRatings.includes(rating)) {
      const index = updatedRatings.indexOf(rating);
      updatedRatings.splice(index, 1);
    } else {
      updatedRatings.push(rating);
    }
    
    setStarRating(updatedRatings);
    applyFilters(updatedRatings, selectedAmenities, priceRange);
  };

  const handleAmenityFilter = (amenity: string) => {
    const updatedAmenities = [...selectedAmenities];
    
    if (updatedAmenities.includes(amenity)) {
      const index = updatedAmenities.indexOf(amenity);
      updatedAmenities.splice(index, 1);
    } else {
      updatedAmenities.push(amenity);
    }
    
    setSelectedAmenities(updatedAmenities);
    applyFilters(starRating, updatedAmenities, priceRange);
  };

  const applyFilters = (
    ratings: number[], 
    amenities: string[], 
    prices: [number, number]
  ) => {
    let filtered = [...hotels];
    
    // Apply star rating filter
    if (ratings.length > 0) {
      filtered = filtered.filter(hotel => ratings.includes(hotel.rating));
    }
    
    // Apply amenities filter
    if (amenities.length > 0) {
      filtered = filtered.filter(hotel => 
        amenities.every(amenity => hotel.amenities.includes(amenity))
      );
    }
    
    // Apply price range filter
    filtered = filtered.filter(hotel => {
      const hotelPrice = hotel.currency === 'EUR' 
        ? hotel.price * (rates['INR'] / rates['EUR']) 
        : hotel.price;
      return hotelPrice >= prices[0] && hotelPrice <= prices[1];
    });
    
    setFilteredHotels(filtered);
  };

  const handlePriceRangeChange = (range: [number, number]) => {
    setPriceRange(range);
    applyFilters(starRating, selectedAmenities, range);
  };

  const handlePopularDestination = (dest: string) => {
    setLocation(dest);
  };

  // Render star rating
  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, index) => (
      <FaStar
        key={index}
        className={index < rating ? "text-yellow-500" : "text-gray-300"}
      />
    ));
  };

  // Render amenity icon
  const renderAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi':
        return <FaWifi />;
      case 'parking':
        return <FaParking />;
      case 'pool':
        return <FaSwimmingPool />;
      case 'restaurant':
        return <FaCoffee />;
      case 'room-service':
        return <FaConciergeBell />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax Effect and Blending */}
      <div className="relative h-screen overflow-hidden">
        {/* Background image with opacity */}
        <div className="absolute inset-0 bg-cover bg-center z-0" 
          style={{
            backgroundImage: `url(${getHeroImage('hotels')})`,
            height: '120%',
            top: '-10%',
          }}
        />
        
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

        {/* Hero content */}
        <div className="relative z-20 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light tracking-wide mb-6">
            <TranslatedText text="Find Your Perfect Stay" as="span" />
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light">
            <TranslatedText text="Discover amazing hotel deals for your next trip with exclusive discounts" as="span" />
          </p>
        </div>
      </div>

      {/* Search Section - positioned above the hero image but visually in the same spot */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-44 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-visible backdrop-blur-xl p-6 md:p-8">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
              <div className="lg:col-span-2">
                <label className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Destination" as="span" />
                </label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Where are you going?"
                    className={`pl-10 w-full border ${formErrors.location ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (formErrors.location) {
                        setFormErrors(prev => ({ ...prev, location: '' }));
                      }
                    }}
                  />
                  {formErrors.location && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.location}</p>
                  )}
                </div>
              </div>
              
              <div className="col-span-1">
                <label className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Check-in" as="span" />
                </label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <DatePicker
                    selected={checkInDate}
                    onChange={(date: Date | null) => {
                      setCheckInDate(date);
                      if (formErrors.checkInDate) {
                        setFormErrors(prev => ({ ...prev, checkInDate: '' }));
                      }
                    }}
                    className={`pl-10 w-full border ${formErrors.checkInDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                  />
                  {formErrors.checkInDate && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.checkInDate}</p>
                  )}
                </div>
              </div>
              
              <div className="col-span-1">
                <label className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Check-out" as="span" />
                </label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <DatePicker
                    selected={checkOutDate}
                    onChange={(date: Date | null) => {
                      setCheckOutDate(date);
                      if (formErrors.checkOutDate) {
                        setFormErrors(prev => ({ ...prev, checkOutDate: '' }));
                      }
                    }}
                    className={`pl-10 w-full border ${formErrors.checkOutDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                  />
                  {formErrors.checkOutDate && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.checkOutDate}</p>
                  )}
                </div>
              </div>
              
              <div className="col-span-1">
                <label className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Guests & Rooms" as="span" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 
                          <TranslatedText text="Guest" as="span" /> : 
                          <TranslatedText text="Guests" as="span" />
                        }
                      </option>
                    ))}
                  </select>
                  <select 
                    className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                    value={rooms}
                    onChange={(e) => setRooms(parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 
                          <TranslatedText text="Room" as="span" /> : 
                          <TranslatedText text="Rooms" as="span" />
                        }
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              {/* Popular Destinations */}
              <div className="hidden md:block">
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  <TranslatedText text="Popular:" as="span" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularDestinations.map((dest, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handlePopularDestination(dest)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600"
                    >
                      {dest}
                    </button>
                  ))}
                </div>
              </div>
              
              <button
                type="submit"
                className="px-8 py-3 bg-black text-white text-sm uppercase tracking-wide font-medium flex items-center hover:bg-gray-900 transition-colors rounded-md shadow-md hover:shadow-lg"
              >
                <FaSearch className="mr-2" /> <TranslatedText text="Search" as="span" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Position the floating elements below the search section */}
      <div className="relative">
        {/* Floating decorative elements */}
        <FloatingElement icon={FaHotel} delay={0} size="lg" position="top-10 left-10" />
        <FloatingElement icon={FaBed} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaSwimmingPool} delay={2} size="lg" position="bottom-[300px] left-20" />
        <FloatingElement icon={FaCoffee} delay={3} size="sm" position="bottom-[400px] right-10" />
        <FloatingElement icon={FaConciergeBell} delay={4} size="md" position="top-60 left-[5%]" />
        <FloatingElement icon={FaParking} delay={5} size="sm" position="bottom-[500px] left-[15%]" />
        <FloatingElement icon={FaWifi} delay={6} size="md" position="top-[200px] right-[10%]" />
        <FloatingElement icon={FaSpa} delay={7} size="lg" position="bottom-[600px] right-[5%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={8} size="md" position="top-[300px] left-[25%]" />
        <FloatingElement icon={FaGlassMartiniAlt} delay={9} size="sm" position="top-[450px] right-[25%]" />
        
        {/* Add more floating elements to fill the empty spaces */}
        <FloatingElement icon={FaUmbrella} delay={1.5} size="sm" position="top-[150px] left-[35%]" />
        <FloatingElement icon={FaUtensils} delay={2.5} size="md" position="top-[250px] right-[35%]" />
        <FloatingElement icon={FaCar} delay={3.5} size="sm" position="bottom-[350px] left-[40%]" />
        <FloatingElement icon={FaShip} delay={4.5} size="lg" position="bottom-[450px] right-[30%]" />
        <FloatingElement icon={FaConciergeBell} delay={5.5} size="sm" position="top-[350px] left-[50%]" />
        <FloatingElement icon={FaCamera} delay={6.5} size="md" position="top-[500px] right-[40%]" />
        <FloatingElement icon={FaSearchIcon} delay={8.5} size="sm" position="bottom-[200px] right-[45%]" />
        <FloatingElement icon={FaWifiAlt} delay={9.5} size="md" position="top-[400px] left-[10%]" />
        <FloatingElement icon={FaMapMarked} delay={10.5} size="sm" position="top-[550px] right-[15%]" />
        
        {/* Fill in the middle sections */}
        <FloatingElement icon={FaPaperPlane} delay={1.2} size="sm" position="top-[180px] left-[18%]" />
        <FloatingElement icon={FaMapPin} delay={2.2} size="md" position="top-[280px] right-[18%]" />
        <FloatingElement icon={FaTicketAlt} delay={3.2} size="sm" position="bottom-[380px] left-[48%]" />
        <FloatingElement icon={FaCompass} delay={4.2} size="lg" position="bottom-[480px] right-[48%]" />
        <FloatingElement icon={FaBed} delay={5.2} size="sm" position="top-[380px] left-[38%]" />
        <FloatingElement icon={FaHotel} delay={6.2} size="md" position="top-[520px] right-[52%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={7.2} size="sm" position="bottom-[520px] left-[42%]" />
        <FloatingElement icon={FaPassport} delay={8.2} size="md" position="bottom-[250px] right-[22%]" />
        <FloatingElement icon={FaCloudSun} delay={9.2} size="sm" position="top-[420px] left-[22%]" />
        <FloatingElement icon={FaSwimmingPool} delay={10.2} size="lg" position="top-[580px] right-[32%]" />

        {/* Results Section */}
        {searchPerformed && (
          <div className="max-w-7xl mx-auto px-4 py-8 mb-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Filters Sidebar */}
              <div className="md:w-1/4">
                <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                  <h3 className="font-medium text-lg mb-4">
                    <TranslatedText text="Filter by:" as="span" />
                  </h3>
                  
                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Price Range (per night)" as="span" />
                    </h4>
                    <div className="flex justify-between mb-2">
                      <span>{convertPrice(priceRange[0], 'INR')}</span>
                      <span>{convertPrice(priceRange[1], 'INR')}</span>
                    </div>
                    <RangeSlider 
                      min={0} 
                      max={50000} 
                      step={500}
                      value={priceRange}
                      onInput={handlePriceRangeChange}
                      className="my-4"
                    />
                  </div>

                  {/* Star Rating */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Star Rating" as="span" />
                    </h4>
                    {[5, 4, 3, 2, 1].map(rating => (
                      <div key={rating} className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          id={`star-${rating}`}
                          checked={starRating.includes(rating)}
                          onChange={() => handleStarRatingFilter(rating)}
                          className="mr-2"
                        />
                        <label htmlFor={`star-${rating}`} className="flex items-center">
                          {renderStars(rating)}
                        </label>
                      </div>
                    ))}
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Amenities" as="span" />
                    </h4>
                    {['wifi', 'pool', 'parking', 'restaurant', 'room-service'].map(amenity => (
                      <div key={amenity} className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          id={`amenity-${amenity}`}
                          checked={selectedAmenities.includes(amenity)}
                          onChange={() => handleAmenityFilter(amenity)}
                          className="mr-2"
                        />
                        <label htmlFor={`amenity-${amenity}`} className="flex items-center">
                          <span className="mr-2">{renderAmenityIcon(amenity)}</span>
                          <span className="capitalize">
                            <TranslatedText text={amenity.replace('-', ' ')} as="span" />
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Hotel Listings */}
              <div className="md:w-3/4">
                {/* Sort Options */}
                <div className="flex justify-between items-center mb-6">
                  <p className="text-gray-600">
                    {filteredHotels.length} {filteredHotels.length === 1 ? 
                      <TranslatedText text="property" as="span" /> : 
                      <TranslatedText text="properties" as="span" />
                    } found
                    {location && ` in ${location}`}
                  </p>
                  <div className="relative">
                    <select 
                      className="bg-white py-2 px-4 rounded-md shadow mr-2 text-sm appearance-none pr-8"
                      value={sortBy}
                      onChange={(e) => handleSort(e.target.value)}
                    >
                      <option value="recommended">
                        <TranslatedText text="Recommended" as="span" />
                      </option>
                      <option value="price-low">
                        <TranslatedText text="Price: Low to High" as="span" />
                      </option>
                      <option value="price-high">
                        <TranslatedText text="Price: High to Low" as="span" />
                      </option>
                      <option value="rating">
                        <TranslatedText text="Rating" as="span" />
                      </option>
                      <option value="reviews">
                        <TranslatedText text="Most Reviews" as="span" />
                      </option>
                    </select>
                    <FaSortAmountDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                </div>
                
                {/* Hotel Cards */}
                <div className="space-y-6">
                  {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel) => (
                      <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="flex flex-col md:flex-row">
                          {/* Hotel Image */}
                          <div className="md:w-1/3 h-64 md:h-auto relative">
                            <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                          </div>
                          
                          {/* Hotel Info */}
                          <div className="md:w-2/3 p-4 md:p-6 flex flex-col">
                            <div className="flex flex-col md:flex-row justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-medium mb-1">{hotel.name}</h3>
                                <div className="flex items-center mb-2">
                                  <div className="flex mr-2">
                                    {renderStars(hotel.rating)}
                                  </div>
                                  <span className="text-sm text-gray-500">
                                    {hotel.reviews} <TranslatedText text="reviews" as="span" />
                                  </span>
                                </div>
                                <p className="text-sm text-gray-500 mb-2">{hotel.location} • {hotel.distance}</p>
                                <p className="text-sm mb-2">{hotel.description}</p>
                              </div>
                            </div>
                            
                            {/* Amenities */}
                            <div className="flex flex-wrap gap-3 mb-4">
                              {hotel.amenities.slice(0, 5).map((amenity, index) => (
                                <div key={index} className="flex items-center text-xs bg-gray-100 px-2 py-1 rounded">
                                  <span className="mr-1">{renderAmenityIcon(amenity)}</span>
                                  <span className="capitalize">
                                    <TranslatedText text={amenity.replace('-', ' ')} as="span" />
                                  </span>
                                </div>
                              ))}
                              {hotel.amenities.length > 5 && (
                                <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                                  +{hotel.amenities.length - 5} <TranslatedText text="more" as="span" />
                                </div>
                              )}
                            </div>
                            
                            {/* Bottom Section */}
                            <div className="mt-auto flex flex-col md:flex-row justify-between items-end">
                              <div className="mb-3 md:mb-0">
                                {hotel.freeCancel && (
                                  <span className="text-sm text-green-600 font-medium block">
                                    <TranslatedText text="FREE cancellation" as="span" />
                                  </span>
                                )}
                                {hotel.prepayment ? (
                                  <span className="text-sm text-gray-500 block">
                                    <TranslatedText text="Pay at the property" as="span" />
                                  </span>
                                ) : (
                                  <span className="text-sm text-gray-500 block">
                                    <TranslatedText text="No prepayment needed" as="span" />
                                  </span>
                                )}
                                {hotel.breakfast && (
                                  <span className="text-sm text-gray-500 block">
                                    <TranslatedText text="Breakfast included" as="span" />
                                  </span>
                                )}
                              </div>
                              <div className="text-right">
                                <div className="flex flex-col">
                                  <span className="text-2xl font-bold">
                                    {convertPrice(hotel.price, hotel.currency)}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {hotel.perNight ? 
                                      <TranslatedText text="per night" as="span" /> : 
                                      <TranslatedText text="total stay" as="span" />
                                    }
                                  </span>
                                  {hotel.roomsLeft && hotel.roomsLeft < 10 && (
                                    <span className="text-xs text-red-500 font-semibold mt-1">
                                      <TranslatedText text="Only" as="span" /> {hotel.roomsLeft} <TranslatedText text="rooms left at this price!" as="span" />
                                    </span>
                                  )}
                                </div>
                                <button 
                                  className="mt-2 bg-black text-white py-2 px-6 rounded-md hover:bg-gray-800 transition-colors w-full"
                                  onClick={() => setSelectedHotel(hotel)}
                                >
                                  <TranslatedText text="View Deal" as="span" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-white rounded-lg shadow-md p-6 text-center">
                      <p className="text-xl text-gray-500">
                        <TranslatedText text="No hotels found matching your criteria" as="span" />
                      </p>
                      <p className="text-gray-400 mt-2">
                        <TranslatedText text="Try adjusting your search parameters" as="span" />
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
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
      
      {/* Script to handle range slider fill effect for Chrome */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            const rangeInputs = document.querySelectorAll('input[type="range"].range-slider');
            
            function handleInputChange(e) {
              let target = e.target;
              const min = target.min;
              const max = target.max;
              const val = target.value;
              
              target.style.setProperty('--progress', val / (max - min) * 100 + '%');
            }
            
            rangeInputs.forEach(input => {
              input.addEventListener('input', handleInputChange);
              // Initialize
              const min = input.min || 0;
              const max = input.max || 100;
              const val = input.value || 0;
              input.style.setProperty('--progress', val / (max - min) * 100 + '%');
            });
          });
        `
      }} />

      {/* Add Modal at the bottom of the component, before the style tags */}
      {selectedHotel && (
        <ItemModal
          item={selectedHotel}
          itemType="hotel"
          onClose={() => setSelectedHotel(null)}
        />
      )}
    </div>
  );
};

export default Hotels; 