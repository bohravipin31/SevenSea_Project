import React, { useState, useEffect } from 'react';
import { FaMotorcycle, FaMapMarkerAlt, FaUser, FaGasPump, FaCog, FaRupeeSign, FaCrosshairs, FaShieldAlt, FaRoad, FaRoute, FaChevronDown, FaChevronUp, FaStar, FaStarHalfAlt, FaRegStar, FaSearch, FaSortAmountDown } from 'react-icons/fa';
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

// Mock data for bikes
const MOCK_BIKES = [
  {
    id: 'bike001',
    name: 'Royal Enfield Classic 350',
    image: 'https://cdn.bikedekho.com/processedimages/royal-enfield/classic350/640X309/classic35066d56e63bd408.jpg',
    location: 'Goa',
    rating: 4.8,
    reviews: 312,
    price: 800,
    currency: 'INR',
    type: 'Cruiser',
    engineCC: 350,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['Helmet Included', 'Saddle Bags Available', 'GPS Mount', 'First Aid Kit'],
    selfDrive: true,
    minDays: 1,
    description: 'Iconic Indian motorcycle perfect for coastal rides.',
    insuranceIncluded: true,
    mileageLimit: '150 km/day',
    securityDeposit: 2000,
    availableLocations: ['Panaji', 'Calangute', 'Anjuna', 'Baga'],
    popularRoutes: ['North Goa Circuit', 'South Goa Beaches', 'Old Goa Heritage']
  },
  {
    id: 'bike002',
    name: 'KTM Duke 200',
    image: 'https://cdn.bikedekho.com/processedimages/ktm/2023-200-duke/source/2023-200-duke66fea6b410ee9.jpg',
    location: 'Manali',
    rating: 4.7,
    reviews: 178,
    price: 1200,
    currency: 'INR',
    type: 'Sports',
    engineCC: 200,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['Helmet', 'Riding Jacket', 'Gloves', 'GPS Navigation'],
    selfDrive: true,
    minDays: 2,
    description: 'Powerful and agile bike for mountain adventures.',
    insuranceIncluded: true,
    mileageLimit: '120 km/day',
    securityDeposit: 3000,
    availableLocations: ['Manali', 'Kullu', 'Rohtang'],
    popularRoutes: ['Manali-Leh', 'Spiti Valley', 'Rohtang Pass']
  },
  {
    id: 'bike003',
    name: 'Honda Activa 6G',
    image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g65e80a524ce81.jpg?imwidth=400&impolicy=resize',
    location: 'Pondicherry',
    rating: 4.5,
    reviews: 245,
    price: 400,
    currency: 'INR',
    type: 'Scooter',
    engineCC: 110,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    features: ['Helmet', 'Storage Box', 'Phone Mount', 'USB Charging'],
    selfDrive: true,
    minDays: 1,
    description: 'Reliable scooter perfect for city exploration.',
    insuranceIncluded: true,
    mileageLimit: '100 km/day',
    securityDeposit: 1000,
    availableLocations: ['White Town', 'Auroville', 'Rock Beach'],
    popularRoutes: ['Pondicherry Heritage Tour', 'Auroville Circuit', 'Beach Route']
  },
  {
    id: 'bike004',
    name: 'Bajaj Avenger 220',
    image: 'https://images.timesdrive.in/photo/msid-151050538,thumbsize-425270,width-560,height-250,false/151050538.jpg',
    location: 'Udaipur',
    rating: 4.6,
    reviews: 167,
    price: 900,
    currency: 'INR',
    type: 'Cruiser',
    engineCC: 220,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['Helmet', 'Riding Gear', 'Bluetooth Comm', 'Maps'],
    selfDrive: true,
    minDays: 1,
    description: 'Comfortable cruiser for exploring Rajasthan.',
    insuranceIncluded: true,
    mileageLimit: '130 km/day',
    securityDeposit: 2000,
    availableLocations: ['Udaipur', 'Mount Abu', 'Chittorgarh'],
    popularRoutes: ['Udaipur City Tour', 'Lake Circuit', 'Heritage Route']
  },
  {
    id: 'bike005',
    name: 'Yamaha FZ-S',
    image: 'https://images.timesdrive.in/photo/msid-151062307,thumbsize-538270,width-560,height-250,false/151062307.jpg',
    location: 'Mumbai',
    rating: 4.4,
    reviews: 132,
    price: 700,
    currency: 'INR',
    type: 'Sports',
    engineCC: 150,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['Helmet', 'Gloves', 'Phone Mount', 'Rain Cover'],
    selfDrive: true,
    minDays: 1,
    description: 'Stylish and reliable bike for city commuting.',
    insuranceIncluded: true,
    mileageLimit: '120 km/day',
    securityDeposit: 1500,
    availableLocations: ['Mumbai', 'Thane', 'Navi Mumbai'],
    popularRoutes: ['Mumbai Coastal Ride', 'Gateway to Elephanta', 'Mumbai-Lonavala']
  },
  {
    id: 'bike006',
    name: 'Hero Xpulse 200',
    image: 'https://cdn.bikedekho.com/processedimages/hero/xpulse-200/494X300/xpulse-2006464ccccd02ec.jpg?imwidth=400&impolicy=resize',
    location: 'Ladakh',
    rating: 4.9,
    reviews: 98,
    price: 1500,
    currency: 'INR',
    type: 'Adventure',
    engineCC: 200,
    transmission: 'Manual',
    fuelType: 'Petrol',
    features: ['Full Riding Gear', 'Panniers', 'GPS', 'Toolkit', 'Emergency Support'],
    selfDrive: true,
    minDays: 3,
    description: 'Perfect adventure motorcycle for Himalayan terrains.',
    insuranceIncluded: true,
    mileageLimit: '100 km/day',
    securityDeposit: 5000,
    availableLocations: ['Leh', 'Kargil', 'Nubra Valley'],
    popularRoutes: ['Leh-Ladakh Circuit', 'Khardung La Pass', 'Pangong Lake']
  }
];

// Popular Indian destinations for bike rentals
const popularDestinations = [
  'Goa',
  'Manali',
  'Pondicherry',
  'Udaipur',
  'Mumbai',
  'Ladakh',
  'Kerala',
  'Hampi',
  'Rishikesh',
  'Darjeeling'
];

// Bike categories
const bikeCategories = [
  { name: 'Scooter', icon: FaMotorcycle },
  { name: 'Cruiser', icon: FaMotorcycle },
  { name: 'Sports', icon: FaMotorcycle },
  { name: 'Adventure', icon: FaMotorcycle }
];

// Features icons mapping
const featureIcons: Record<string, any> = {
  'Helmet': FaCrosshairs,
  'GPS': FaRoute,
  'Gloves': FaUser,
  'Riding Gear': FaShieldAlt,
  'Toolkit': FaCog,
};

const Bikes = () => {
  const navigate = useNavigate();
  const { currency, rates } = useCurrency();
  
  // State for bikes, filters, and search
  const [bikes, setBikes] = useState(MOCK_BIKES);
  const [filteredBikes, setFilteredBikes] = useState(MOCK_BIKES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState('');
  
  // Search form state
  const [searchParams, setSearchParams] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
    bikeType: ''
  });
  
  // Filter states
  const [bikeTypeFilters, setBikeTypeFilters] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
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
        let filtered = [...MOCK_BIKES];
        
        // Apply location filter
        if (searchParams.location) {
          filtered = filtered.filter(bike => 
            bike.location.toLowerCase().includes(searchParams.location.toLowerCase()) ||
            bike.availableLocations.some(loc => 
              loc.toLowerCase().includes(searchParams.location.toLowerCase())
            )
          );
        }
        
        // Apply bike type filter
        if (searchParams.bikeType) {
          filtered = filtered.filter(bike => 
            bike.type.toLowerCase() === searchParams.bikeType.toLowerCase()
          );
        }
        
        setBikes(filtered);
        setFilteredBikes(filtered);
        setLoading(false);
      } catch (err) {
        setError('Error searching for bikes. Please try again.');
        setLoading(false);
      }
    }, 800);
  };
  
  // Sort handlers
  const handleSort = (type: string) => {
    let sorted = [...filteredBikes];
    
    if (type === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (type === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (type === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    
    setSortOrder(type);
    setFilteredBikes(sorted);
  };
  
  // Filter handlers
  const handleBikeTypeFilter = (type: string) => {
    if (bikeTypeFilters.includes(type)) {
      setBikeTypeFilters(bikeTypeFilters.filter(t => t !== type));
    } else {
      setBikeTypeFilters([...bikeTypeFilters, type]);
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
    let filtered = [...bikes];
    
    // Apply bike type filters
    if (bikeTypeFilters.length > 0) {
      filtered = filtered.filter(bike => 
        bikeTypeFilters.includes(bike.type)
      );
    }
    
    // Apply price range filter
    filtered = filtered.filter(bike => 
      bike.price >= priceRange[0] && bike.price <= priceRange[1]
    );
    
    setFilteredBikes(filtered);
  }, [bikes, bikeTypeFilters, priceRange]);
  
  // Helper function to render bike feature icons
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
  
  // Handle bike booking
  const handleBookBike = (bike: any) => {
    // Prepare booking data
    const bookingData = {
      id: bike.id,
      type: 'bike',
      title: bike.name,
      image: bike.image,
      details: {
        location: bike.location,
        type: bike.type,
        engineCC: bike.engineCC,
        features: bike.features,
        transmission: bike.transmission,
      },
      pricing: {
        basePrice: bike.price,
        taxes: Math.round(bike.price * 0.18),
        fees: Math.round(bike.price * 0.05),
        discount: 0,
        total: Math.round(bike.price * 1.23),
        currency: bike.currency
      }
    };
    
    // Store selected bike in session storage
    sessionStorage.setItem('selectedBike', JSON.stringify(bookingData));
    
    // Navigate to checkout page with the booking data
    navigate('/checkout', { state: { bikeDetails: bookingData } });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section with background image */}
      <div className="relative h-screen overflow-hidden">
        {/* Background image with opacity */}
        <div className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url(${getHeroImage('bikes')})`,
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
            <TranslatedText text="Discover India on Two Wheels" as="span" />
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light">
            <TranslatedText text="Rent quality bikes for adventure and exploration" as="span" />
          </p>
        </div>
      </div>
      {/* Search Section - positioned above the hero image */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-44 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-hidden backdrop-blur-xl p-6 md:p-8">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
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
                <label htmlFor="bikeType" className="block text-xs text-gray-500 uppercase mb-2">
                  <TranslatedText text="Bike Type" as="span" />
                </label>
                <select
                  id="bikeType"
                  name="bikeType"
                  value={searchParams.bikeType}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                >
                  <option value="">
                    <TranslatedText text="Any Type" as="span" />
                  </option>
                  <option value="Scooter">
                    <TranslatedText text="Scooter" as="span" />
                  </option>
                  <option value="Cruiser">
                    <TranslatedText text="Cruiser" as="span" />
                  </option>
                  <option value="Sports">
                    <TranslatedText text="Sports" as="span" />
                  </option>
                  <option value="Adventure">
                    <TranslatedText text="Adventure" as="span" />
                  </option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              {/* Popular Destinations */}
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
              <h3 className="font-medium text-lg mb-4">
                <TranslatedText text="Filter by:" as="span" />
              </h3>
              {/* Bike Type Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-2">
                  <TranslatedText text="Bike Type" as="span" />
                </h4>
                <div className="space-y-2">
                  {bikeCategories.map((category) => (
                    <div key={category.name} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        id={`type-${category.name}`}
                        checked={bikeTypeFilters.includes(category.name)}
                        onChange={() => handleBikeTypeFilter(category.name)}
                        className="mr-2"
                      />
                      <label htmlFor={`type-${category.name}`} className="text-sm text-gray-700">
                        <TranslatedText text={category.name} as="span" />
                      </label>
                    </div>
                  ))}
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
                  max={2000} 
                  step={100}
                  value={priceRange}
                  onInput={handlePriceRangeChange}
                  className="my-4"
                />
              </div>
            </div>
          </div>
          {/* Results Section */}
          <div className="lg:col-span-3">
            {/* Sort & Results Header */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 text-base md:text-lg">
                {filteredBikes.length} {filteredBikes.length === 1 ? 
                  <TranslatedText text="bike" as="span" /> : 
                  <TranslatedText text="bikes" as="span" />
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
            {/* Bike Listings */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin w-12 h-12 border-4 border-black border-t-transparent rounded-full"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 p-4 rounded-md text-red-700">
                {error}
              </div>
            ) : filteredBikes.length === 0 ? (
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-lg font-medium mb-2">
                  <TranslatedText text="No bikes found" as="span" />
                </h3>
                <p className="text-gray-600 mb-4">
                  <TranslatedText text="Try adjusting your filters or search for a different location." as="span" />
                </p>
                <button
                  onClick={() => {
                    setBikeTypeFilters([]);
                    setPriceRange([0, 2000]);
                    setSearchParams({
                      location: '',
                      pickupDate: '',
                      returnDate: '',
                      bikeType: ''
                    });
                    setBikes(MOCK_BIKES);
                    setFilteredBikes(MOCK_BIKES);
                  }}
                  className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200"
                >
                  <TranslatedText text="Reset Filters" as="span" />
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredBikes.map((bike) => (
                  <div key={bike.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
                    <div className="flex flex-col md:flex-row">
                      {/* Bike Image */}
                      <div className="md:w-2/5 h-64 md:h-auto">
                        <img 
                          src={bike.image} 
                          alt={bike.name} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000";
                          }}
                        />
                      </div>
                      
                      {/* Bike Details */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-semibold">{bike.name}</h3>
                            {renderStars(bike.rating)}
                          </div>
                          
                          <div className="flex items-center text-sm text-gray-600 mb-4">
                            <FaMapMarkerAlt className="mr-1" />
                            <span>{bike.location}</span>
                            <span className="mx-2">•</span>
                            <span>{bike.reviews} <TranslatedText text="reviews" as="span" /></span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4">
                            <div className="flex items-center text-sm">
                              <FaCog className="mr-2 text-gray-500" />
                              <span>{bike.engineCC} CC</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaCog className="mr-2 text-gray-500" />
                              <span>{bike.transmission}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaGasPump className="mr-2 text-gray-500" />
                              <span>{bike.fuelType}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <FaRoad className="mr-2 text-gray-500" />
                              <span>{bike.mileageLimit}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center mb-3">
                            {bike.features.slice(0, 4).map(feature => 
                              renderFeatureIcon(feature)
                            )}
                            {bike.features.length > 4 && (
                              <span className="text-xs text-gray-600">
                                +{bike.features.length - 4} <TranslatedText text="more" as="span" />
                              </span>
                            )}
                          </div>
                          
                          {/* Popular Routes */}
                          <div className="mb-4">
                            <span className="text-sm text-gray-700 font-medium">
                              <TranslatedText text="Popular routes:" as="span" />
                            </span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {bike.popularRoutes.map((route) => (
                                <span key={route} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                                  {route}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-2xl font-bold">{convertPrice(bike.price, bike.currency)}</span>
                            <span className="text-gray-600 text-sm ml-1">
                              <TranslatedText text="per day" as="span" />
                            </span>
                          </div>
                          <button
                            onClick={() => handleBookBike(bike)}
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
        <FloatingElement icon={FaMotorcycle} delay={0} size="lg" position="top-32 left-10" />
        <FloatingElement icon={FaRupeeSign} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaMotorcycle} delay={2} size="lg" position="bottom-20 left-20" />
        <FloatingElement icon={FaCrosshairs} delay={3} size="sm" position="bottom-32 right-10" />
        <FloatingElement icon={FaMotorcycle} delay={4} size="md" position="top-60 left-[40%]" />
        <FloatingElement icon={FaShieldAlt} delay={5} size="sm" position="top-80 right-[30%]" />
        <FloatingElement icon={FaMotorcycle} delay={6} size="lg" position="bottom-40 right-[35%]" />
        <FloatingElement icon={FaRoute} delay={7} size="md" position="bottom-60 left-[25%]" />
      </div>
    </div>
  );
};

export default Bikes; 