import React, { useState, useEffect } from 'react';
import { FaCar, FaMapMarkerAlt, FaUser, FaGasPump, FaCog, FaRupeeSign, FaWrench, FaShieldAlt, FaRoad, FaSnowflake, FaRoute, FaMusic, FaChair, FaChevronDown, FaChevronUp, FaStar, FaStarHalfAlt, FaRegStar, FaSearch, FaSortAmountDown } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../range-slider-overrides.css';
import { getHeroImage } from '../utils/heroImages';
import TranslatedText from '../components/TranslatedText';

// FloatingElement Component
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
      className={`absolute ${position} ${sizeClasses[size]} text-gray-300 opacity-50 z-0`}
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

// Mock data for cars
const MOCK_CARS = [
  {
    id: 'car001',
    name: 'Toyota Innova Crysta',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000',
    location: 'Delhi NCR',
    rating: 4.8,
    reviews: 234,
    price: 3000, // per day
    currency: 'INR',
    type: 'SUV',
    seats: 7,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    features: ['AC', 'GPS', 'Bluetooth', 'Parking Sensors', 'Airbags'],
    availableWithDriver: true,
    selfDrive: true,
    minDays: 1,
    description: 'Perfect for family trips and group travel in comfort.',
    insuranceIncluded: true,
    mileageLimit: '250 km/day',
    securityDeposit: 5000,
    availableLocations: ['Delhi', 'Gurgaon', 'Noida', 'Ghaziabad'],
    popularRoutes: ['Delhi-Agra', 'Delhi-Jaipur', 'Delhi-Chandigarh']
  },
  {
    id: 'car002',
    name: 'Maruti Swift Dzire',
    image: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Dzire/11387/1731318279714/front-left-side-47.jpg',
    location: 'Mumbai',
    rating: 4.6,
    reviews: 189,
    price: 1800,
    currency: 'INR',
    type: 'Sedan',
    seats: 5,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['AC', 'Power Steering', 'Central Locking', 'ABS'],
    availableWithDriver: true,
    selfDrive: true,
    minDays: 1,
    description: 'Economic and reliable sedan perfect for city travel.',
    insuranceIncluded: true,
    mileageLimit: '200 km/day',
    securityDeposit: 3000,
    availableLocations: ['Mumbai', 'Thane', 'Navi Mumbai'],
    popularRoutes: ['Mumbai-Pune', 'Mumbai-Lonavala', 'Mumbai-Alibaug']
  },
  {
    id: 'car003',
    name: 'Mahindra Thar',
    image: 'https://images.unsplash.com/photo-1612911912304-897034039303?q=80&w=1000',
    location: 'Bangalore',
    rating: 4.9,
    reviews: 156,
    price: 4500,
    currency: 'INR',
    type: 'SUV',
    seats: 4,
    transmission: 'Manual',
    fuelType: 'Diesel',
    features: ['4x4', 'AC', 'Hardtop', 'Music System', 'Off-road Tires'],
    availableWithDriver: false,
    selfDrive: true,
    minDays: 2,
    description: 'Perfect for adventure trips and off-road experiences.',
    insuranceIncluded: true,
    mileageLimit: '150 km/day',
    securityDeposit: 10000,
    availableLocations: ['Bangalore', 'Mysore', 'Coorg'],
    popularRoutes: ['Bangalore-Coorg', 'Bangalore-Chikmagalur', 'Bangalore-Ooty']
  },
  {
    id: 'car004',
    name: 'Hyundai Creta',
    image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?q=80&w=1000',
    location: 'Chennai',
    rating: 4.7,
    reviews: 203,
    price: 2800,
    currency: 'INR',
    type: 'SUV',
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    features: ['Panoramic Sunroof', 'AC', 'GPS', 'Cruise Control', 'Wireless Charging'],
    availableWithDriver: true,
    selfDrive: true,
    minDays: 1,
    description: 'Comfortable SUV with premium features for family trips.',
    insuranceIncluded: true,
    mileageLimit: '200 km/day',
    securityDeposit: 5000,
    availableLocations: ['Chennai', 'Pondicherry', 'Vellore'],
    popularRoutes: ['Chennai-Pondicherry', 'Chennai-Tirupati', 'Chennai-Mahabalipuram']
  },
  {
    id: 'car005',
    name: 'Maruti Suzuki Alto',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1000',
    location: 'Jaipur',
    rating: 4.3,
    reviews: 143,
    price: 1200,
    currency: 'INR',
    type: 'Hatchback',
    seats: 4,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['AC', 'Power Steering', 'CD Player'],
    availableWithDriver: true,
    selfDrive: true,
    minDays: 1,
    description: 'Budget-friendly compact car for city exploration.',
    insuranceIncluded: true,
    mileageLimit: '180 km/day',
    securityDeposit: 2000,
    availableLocations: ['Jaipur', 'Ajmer', 'Pushkar'],
    popularRoutes: ['Jaipur-Udaipur', 'Jaipur-Jodhpur', 'Pink City Tour']
  },
  {
    id: 'car006',
    name: 'Toyota Fortuner',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000',
    location: 'Goa',
    rating: 4.9,
    reviews: 107,
    price: 6000,
    currency: 'INR',
    type: 'Luxury SUV',
    seats: 7,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    features: ['Leather Seats', 'Sunroof', 'GPS', 'Premium Sound System', 'Cruise Control'],
    availableWithDriver: true,
    selfDrive: true,
    minDays: 2,
    description: 'Premium SUV for luxury travel experiences.',
    insuranceIncluded: true,
    mileageLimit: '200 km/day',
    securityDeposit: 15000,
    availableLocations: ['Panaji', 'Calangute', 'Vasco da Gama'],
    popularRoutes: ['North Goa Tour', 'South Goa Beaches', 'Goa-Hampi']
  }
];

// Popular Indian destinations for car rentals
const popularDestinations = [
  'Delhi NCR',
  'Mumbai',
  'Bangalore',
  'Goa',
  'Jaipur',
  'Chennai',
  'Hyderabad',
  'Kolkata',
  'Rishikesh',
  'Kerala'
];

// Car categories
const carCategories = [
  { name: 'Hatchback', icon: FaCar },
  { name: 'Sedan', icon: FaCar },
  { name: 'SUV', icon: FaCar },
  { name: 'Luxury', icon: FaCar },
  { name: 'MUV', icon: FaCar }
];

// Features icons mapping
const featureIcons: Record<string, any> = {
  'AC': FaSnowflake,
  'GPS': FaRoute,
  'Bluetooth': FaMusic,
  'Sunroof': FaCar,
  'Leather Seats': FaChair,
  'Airbags': FaShieldAlt,
  '4x4': FaCar,
};

const Cars = () => {
  const navigate = useNavigate();
  const { currency, rates } = useCurrency();
  
  // State for cars, filters, and search
  const [cars, setCars] = useState(MOCK_CARS);
  const [filteredCars, setFilteredCars] = useState(MOCK_CARS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState('');
  
  // Search form state
  const [searchParams, setSearchParams] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
    carType: '',
    withDriver: ''
  });
  
  // Filter states
  const [carTypeFilters, setCarTypeFilters] = useState<string[]>([]);
  const [driverOptionFilters, setDriverOptionFilters] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [filtersVisible, setFiltersVisible] = useState(true);
  
  // Handle price conversion with currency context
  const convertPrice = (price: number, baseCurrency: string) => {
    if (!rates[currency.code] || !rates[baseCurrency]) {
      return `${currency.symbol}${price.toLocaleString()}`;
    }
    
    const convertedPrice = price * (rates[currency.code] / rates[baseCurrency]);
    return `${currency.symbol}${Math.round(convertedPrice).toLocaleString()}`;
  };
  
  // Search form handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      try {
        let filtered = [...MOCK_CARS];
        
        // Apply location filter
        if (searchParams.location) {
          filtered = filtered.filter(car => 
            car.location.toLowerCase().includes(searchParams.location.toLowerCase()) ||
            car.availableLocations.some(loc => 
              loc.toLowerCase().includes(searchParams.location.toLowerCase())
            )
          );
        }
        
        // Apply car type filter
        if (searchParams.carType) {
          filtered = filtered.filter(car => 
            car.type.toLowerCase() === searchParams.carType.toLowerCase()
          );
        }
        
        // Apply driver option filter
        if (searchParams.withDriver === 'yes') {
          filtered = filtered.filter(car => car.availableWithDriver);
        } else if (searchParams.withDriver === 'no') {
          filtered = filtered.filter(car => car.selfDrive);
        }
        
        setCars(filtered);
        setFilteredCars(filtered);
        setLoading(false);
      } catch (err) {
        setError('Error searching for cars. Please try again.');
        setLoading(false);
      }
    }, 800);
  };
  
  // Sort handlers
  const handleSort = (type: string) => {
    let sorted = [...filteredCars];
    
    if (type === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (type === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (type === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    
    setSortOrder(type);
    setFilteredCars(sorted);
  };
  
  // Filter handlers
  const handleCarTypeFilter = (type: string) => {
    if (carTypeFilters.includes(type)) {
      setCarTypeFilters(carTypeFilters.filter(t => t !== type));
    } else {
      setCarTypeFilters([...carTypeFilters, type]);
    }
  };
  
  const handleDriverOptionFilter = (option: string) => {
    if (driverOptionFilters.includes(option)) {
      setDriverOptionFilters(driverOptionFilters.filter(o => o !== option));
    } else {
      setDriverOptionFilters([...driverOptionFilters, option]);
    }
  };
  
  const handlePriceRangeChange = (range: [number, number]) => {
    setPriceRange(range);
  };
  
  const handlePopularDestination = (dest: string) => {
    setSearchParams(prev => ({ ...prev, location: dest }));
  };
  
  // Apply all filters
  useEffect(() => {
    let filtered = [...cars];
    
    // Apply car type filters
    if (carTypeFilters.length > 0) {
      filtered = filtered.filter(car => 
        carTypeFilters.includes(car.type)
      );
    }
    
    // Apply driver option filters
    if (driverOptionFilters.length > 0) {
      filtered = filtered.filter(car => 
        (driverOptionFilters.includes('driver') && car.availableWithDriver) ||
        (driverOptionFilters.includes('self') && car.selfDrive)
      );
    }
    
    // Apply price range filter
    filtered = filtered.filter(car => 
      car.price >= priceRange[0] && car.price <= priceRange[1]
    );
    
    setFilteredCars(filtered);
  }, [cars, carTypeFilters, driverOptionFilters, priceRange]);
  
  // Helper function to render car feature icons
  const renderFeatureIcon = (feature: string) => {
    const Icon = featureIcons[feature] || FaCog;
    return (
      <div key={feature} className="flex items-center mr-2 text-xs">
        <Icon className="mr-1 text-gray-500" />
        <span>{feature}</span>
      </div>
    );
  };
  
  // Helper function to render star ratings
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-500" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-500" />);
      }
    }
    
    return (
      <div className="flex items-center">
        {stars}
        <span className="ml-1 text-sm text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };
  
  // Handle car booking
  const handleBookCar = (car: any) => {
    // Prepare booking data
    const bookingData = {
      id: car.id,
      type: 'car',
      title: car.name,
      image: car.image,
      details: {
        location: car.location,
        type: car.type,
        transmission: car.transmission,
        features: car.features,
        withDriver: car.availableWithDriver ? 'Available' : 'Not Available',
        selfDrive: car.selfDrive ? 'Available' : 'Not Available',
      },
      pricing: {
        basePrice: car.price,
        taxes: Math.round(car.price * 0.18),
        fees: Math.round(car.price * 0.05),
        discount: 0,
        total: Math.round(car.price * 1.23),
        currency: car.currency
      }
    };
    
    // Store selected car in session storage
    sessionStorage.setItem('selectedCar', JSON.stringify(bookingData));
    
    // Navigate to checkout page with the booking data
    navigate('/checkout', { state: { carDetails: bookingData } });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section with seamless blending overlays and gradients */}
      <div className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url(${getHeroImage('cars')})`,
            height: '120%',
            top: '-10%',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-transparent z-10" />
        <div 
          className="absolute inset-x-0 bottom-0 z-20" 
          style={{
            height: '30%',
            background: 'linear-gradient(to bottom, transparent 30%, rgba(248, 250, 252, 0.3) 60%, rgba(248, 250, 252, 0.95) 95%, rgb(248, 250, 252))',
            backdropFilter: 'blur(1px)'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 z-25 h-[2px] bg-gradient-to-b from-transparent to-[rgb(248,250,252)] opacity-90" />
        <div className="absolute inset-x-0 bottom-[-1px] z-30 h-[3px] bg-[rgb(248,250,252)] opacity-95" />
        <div className="absolute inset-x-0 bottom-[-3px] z-35 h-[5px] bg-[rgb(248,250,252)]" />
        <div className="relative z-20 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light tracking-wide mb-6">
            <TranslatedText text="Explore India Your Way" as="span" />
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light">
            <TranslatedText text="Rent quality cars with flexible options across India" as="span" />
          </p>
        </div>
      </div>
      
      {/* Search bar below hero */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-44 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-hidden backdrop-blur-xl p-6 md:p-8">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="md:col-span-1">
                <label htmlFor="location" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Pick-up Location" as="span" />
                </label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={searchParams.location}
                    onChange={handleInputChange}
                    placeholder="City, Tourist Spot..."
                    className="pl-10 w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                  />
                </div>
              </div>
              <div className="md:col-span-1">
                <label htmlFor="pickupDate" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Pick-up Date" as="span" />
                </label>
                <input
                  type="date"
                  id="pickupDate"
                  name="pickupDate"
                  value={searchParams.pickupDate}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>
              <div className="md:col-span-1">
                <label htmlFor="returnDate" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Return Date" as="span" />
                </label>
                <input
                  type="date"
                  id="returnDate"
                  name="returnDate"
                  value={searchParams.returnDate}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                />
              </div>
              <div className="md:col-span-1">
                <label htmlFor="carType" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Car Type" as="span" />
                </label>
                <select
                  id="carType"
                  name="carType"
                  value={searchParams.carType}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                >
                  <option value="">
                    <TranslatedText text="Any Type" as="span" />
                  </option>
                  <option value="Hatchback">
                    <TranslatedText text="Hatchback" as="span" />
                  </option>
                  <option value="Sedan">
                    <TranslatedText text="Sedan" as="span" />
                  </option>
                  <option value="SUV">
                    <TranslatedText text="SUV" as="span" />
                  </option>
                  <option value="Luxury">
                    <TranslatedText text="Luxury" as="span" />
                  </option>
                  <option value="MUV">
                    <TranslatedText text="MUV" as="span" />
                  </option>
                </select>
              </div>
              <div className="md:col-span-1">
                <label htmlFor="withDriver" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="With Driver" as="span" />
                </label>
                <select
                  id="withDriver"
                  name="withDriver"
                  value={searchParams.withDriver}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                >
                  <option value="">
                    <TranslatedText text="Any Option" as="span" />
                  </option>
                  <option value="yes">
                    <TranslatedText text="With Driver" as="span" />
                  </option>
                  <option value="no">
                    <TranslatedText text="Self Drive" as="span" />
                  </option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="hidden md:block">
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  <TranslatedText text="Popular:" as="span" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularDestinations.slice(0, 8).map((dest) => (
                    <button
                      key={dest}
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
                disabled={loading}
              >
                {loading ? 
                  <TranslatedText text="Searching..." as="span" /> : 
                  <><FaSearch className="mr-2" /> <TranslatedText text="Search" as="span" /></>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Main content section */}
      <div className="max-w-7xl mx-auto px-4 py-8 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">
                  <TranslatedText text="Filter by:" as="span" />
                </h2>
                <button 
                  onClick={() => setFiltersVisible(!filtersVisible)}
                  className="text-gray-500 hover:text-black"
                >
                  {filtersVisible ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              
              {filtersVisible && (
                <>
                  {/* Car Type Filter */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Car Type" as="span" />
                    </h4>
                    <div className="space-y-2">
                      {carCategories.map((category) => (
                        <div key={category.name} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`type-${category.name}`}
                            checked={carTypeFilters.includes(category.name)}
                            onChange={() => handleCarTypeFilter(category.name)}
                            className="mr-2 h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                          />
                          <label htmlFor={`type-${category.name}`} className="text-sm text-gray-700">
                            <TranslatedText text={category.name} as="span" />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Driver Options Filter */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Driver Options" as="span" />
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="driver-option-driver"
                          checked={driverOptionFilters.includes('driver')}
                          onChange={() => handleDriverOptionFilter('driver')}
                          className="mr-2 h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                        />
                        <label htmlFor="driver-option-driver" className="text-sm text-gray-700">
                          <TranslatedText text="With Driver" as="span" />
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="driver-option-self"
                          checked={driverOptionFilters.includes('self')}
                          onChange={() => handleDriverOptionFilter('self')}
                          className="mr-2 h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                        />
                        <label htmlFor="driver-option-self" className="text-sm text-gray-700">
                          <TranslatedText text="Self Drive" as="span" />
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price Range Filter */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">
                      <TranslatedText text="Price Range (per day)" as="span" />
                    </h4>
                    <div className="flex justify-between mb-2">
                      <span>{convertPrice(priceRange[0], 'INR')}</span>
                      <span>{convertPrice(priceRange[1], 'INR')}</span>
                    </div>
                    <RangeSlider 
                      min={0} 
                      max={20000} 
                      step={500}
                      value={priceRange}
                      onInput={handlePriceRangeChange}
                      className="my-4"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
          
          {/* Results Section */}
          <div className="lg:col-span-3">
            {/* Results Header & Sort Dropdown */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 text-base md:text-lg">
                {filteredCars.length} {filteredCars.length === 1 ? 
                  <TranslatedText text="car" as="span" /> : 
                  <TranslatedText text="cars" as="span" />
                } found
                {searchParams.location && ` for "${searchParams.location}"`}
              </p>
              <div className="relative">
                <select
                  className="bg-white py-2 px-4 rounded-md shadow mr-2 text-sm appearance-none pr-8"
                  value={sortOrder}
                  onChange={(e) => handleSort(e.target.value)}
                >
                  <option value="">
                    <TranslatedText text="Recommended" as="span" />
                  </option>
                  <option value="price_asc">
                    <TranslatedText text="Price: Low to High" as="span" />
                  </option>
                  <option value="price_desc">
                    <TranslatedText text="Price: High to Low" as="span" />
                  </option>
                  <option value="rating">
                    <TranslatedText text="Highest Rated" as="span" />
                  </option>
                </select>
                <FaSortAmountDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
              </div>
            </div>
            
            {/* Car Listings */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-black border-t-transparent rounded-full"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 p-4 rounded-md text-red-700">
                {error}
              </div>
            ) : filteredCars.length === 0 ? (
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-lg font-medium mb-2">
                  <TranslatedText text="No cars found" as="span" />
                </h3>
                <p className="text-gray-600 mb-4">
                  <TranslatedText text="Try adjusting your filters or search for a different location." as="span" />
                </p>
                <button
                  onClick={() => {
                    setCarTypeFilters([]);
                    setDriverOptionFilters([]);
                    setPriceRange([0, 20000]);
                    setSearchParams({
                      location: '',
                      pickupDate: '',
                      returnDate: '',
                      carType: '',
                      withDriver: ''
                    });
                    setCars(MOCK_CARS);
                    setFilteredCars(MOCK_CARS);
                  }}
                  className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200"
                >
                  <TranslatedText text="Reset Filters" as="span" />
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredCars.map((car) => (
                  <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
                    <div className="flex flex-col md:flex-row">
                      {/* Car Image */}
                      <div className="md:w-2/5 h-64 md:h-auto">
                        <img 
                          src={car.image} 
                          alt={car.name} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1000";
                          }}
                        />
                      </div>
                      
                      {/* Car Details */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-semibold">{car.name}</h3>
                            {renderStars(car.rating)}
                          </div>
                          
                          <div className="flex items-center text-sm text-gray-600 mb-4">
                            <FaMapMarkerAlt className="mr-1" />
                            <span>{car.location}</span>
                            <span className="mx-2">•</span>
                            <span>{car.reviews} <TranslatedText text="reviews" as="span" /></span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4">
                            <div className="flex items-center text-sm">
                              <FaUser className="mr-2 text-gray-500" />
                              <span>{car.seats} <TranslatedText text="Seats" as="span" /></span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaCog className="mr-2 text-gray-500" />
                              <span>{car.transmission}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaGasPump className="mr-2 text-gray-500" />
                              <span>{car.fuelType}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaRoad className="mr-2 text-gray-500" />
                              <span>{car.mileageLimit}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center mb-3">
                            {car.features.slice(0, 4).map(feature => 
                              renderFeatureIcon(feature)
                            )}
                            {car.features.length > 4 && (
                              <span className="text-xs text-gray-600">
                                +{car.features.length - 4} <TranslatedText text="more" as="span" />
                              </span>
                            )}
                          </div>
                          
                          {/* Driver Options */}
                          <div className="flex items-center space-x-4 text-sm mb-4">
                            {car.availableWithDriver && (
                              <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full">
                                <TranslatedText text="With Driver" as="span" />
                              </span>
                            )}
                            {car.selfDrive && (
                              <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                                <TranslatedText text="Self Drive" as="span" />
                              </span>
                            )}
                          </div>
                          
                          {/* Popular routes */}
                          <div className="mb-4">
                            <span className="text-sm text-gray-700 font-medium">
                              <TranslatedText text="Popular routes:" as="span" />
                            </span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {car.popularRoutes.map((route: string) => (
                                <span key={route} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                                  {route}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-2xl font-bold">{convertPrice(car.price, car.currency)}</span>
                            <span className="text-gray-600 text-sm ml-1">
                              <TranslatedText text="per day" as="span" />
                            </span>
                          </div>
                          <button
                            onClick={() => handleBookCar(car)}
                            className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200"
                          >
                            <TranslatedText text="Book Now" as="span" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Add floating decorative elements */}
      <div className="relative z-0 overflow-hidden">
        <FloatingElement icon={FaCar} delay={0} size="lg" position="top-32 left-10" />
        <FloatingElement icon={FaRupeeSign} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaCar} delay={2} size="lg" position="bottom-20 left-20" />
        <FloatingElement icon={FaGasPump} delay={3} size="sm" position="bottom-32 right-10" />
        <FloatingElement icon={FaCar} delay={4} size="md" position="top-60 left-[40%]" />
        <FloatingElement icon={FaShieldAlt} delay={5} size="sm" position="top-80 right-[30%]" />
        <FloatingElement icon={FaCar} delay={6} size="lg" position="bottom-40 right-[35%]" />
        <FloatingElement icon={FaWrench} delay={7} size="md" position="bottom-60 left-[25%]" />
      </div>
    </div>
  );
};

export default Cars;