import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaExchangeAlt, FaFilter, FaSortAmountDown, FaLongArrowAltRight, FaPlane, FaRegClock, FaSuitcase, FaGlobeAmericas, FaCompass, FaPassport, FaTicketAlt, FaCloudSun, FaBed, FaUmbrella, FaCar, FaShip, FaCoffee, FaCamera, FaMountain, FaSearch, FaWifi, FaMapMarked, FaPaperPlane, FaMapPin } from 'react-icons/fa';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCurrency } from '../context/CurrencyContext';
import { motion } from 'framer-motion';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../range-slider-overrides.css';
import { getHeroImage } from '../utils/heroImages';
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

// Mock data for flights
const MOCK_FLIGHTS = [
  // Indian flights
  {
    id: 'IN1001',
    airline: 'Air India',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Air_India.svg/1200px-Air_India.svg.png?20230811022958',
    from: 'Delhi (DEL)',
    to: 'Mumbai (BOM)',
    departTime: '06:30',
    arriveTime: '08:45',
    duration: '2h 15m',
    stops: 0,
    price: 5999,
    basePrice: 5999,
    baseCurrency: 'INR',
    available: 23,
    domestic: true,
    departure: new Date(2023, 6, 15),
    flightNumber: 'AI 889',
    aircraft: 'Airbus A320',
    terminal: 'T3',
    baggage: '15kg',
    cabinBaggage: '7kg',
    refundable: true,
  },
  {
    id: 'IN1002',
    airline: 'IndiGo',
    airlineLogo: 'https://airhex.com/images/airline-logos/alt/indigo.png',
    from: 'Bangalore (BLR)',
    to: 'Hyderabad (HYD)',
    departTime: '09:15',
    arriveTime: '10:45',
    duration: '1h 30m',
    stops: 0,
    price: 3499,
    basePrice: 3499,
    baseCurrency: 'INR',
    available: 8,
    domestic: true,
    departure: new Date(2023, 6, 15),
    flightNumber: '6E 4578',
    aircraft: 'Airbus A320neo',
    terminal: 'T1',
    baggage: '15kg',
    cabinBaggage: '7kg',
    refundable: false,
  },
  {
    id: 'IN1003',
    airline: 'Vistara',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2023/06/Vistara-Logo-500x281.png',
    from: 'Mumbai (BOM)',
    to: 'Kolkata (CCU)',
    departTime: '14:50',
    arriveTime: '17:30',
    duration: '2h 40m',
    stops: 0,
    price: 6799,
    basePrice: 6799,
    baseCurrency: 'INR',
    available: 12,
    domestic: true,
    departure: new Date(2023, 6, 15),
    flightNumber: 'UK 736',
    aircraft: 'Boeing 737-800',
    terminal: 'T2',
    baggage: '20kg',
    cabinBaggage: '7kg',
    refundable: true,
  },
  {
    id: 'IN1004',
    airline: 'SpiceJet',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2023/01/SpiceJet-Logo-500x281.png',
    from: 'Chennai (MAA)',
    to: 'Delhi (DEL)',
    departTime: '17:25',
    arriveTime: '20:15',
    duration: '2h 50m',
    stops: 0,
    price: 4999,
    basePrice: 4999,
    baseCurrency: 'INR',
    available: 5,
    domestic: true,
    departure: new Date(2023, 6, 15),
    flightNumber: 'SG 432',
    aircraft: 'Boeing 737-800',
    terminal: 'T1',
    baggage: '15kg',
    cabinBaggage: '7kg',
    refundable: false,
  },
  {
    id: 'IN1005',
    airline: 'Air India',
    airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Air_India.svg/1200px-Air_India.svg.png?20230811022958',
    from: 'Delhi (DEL)',
    to: 'Dubai (DXB)',
    departTime: '21:10',
    arriveTime: '23:30',
    duration: '3h 50m',
    stops: 0,
    price: 19999,
    basePrice: 19999,
    baseCurrency: 'INR',
    available: 18,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'AI 995',
    aircraft: 'Boeing 787-8',
    terminal: 'T3',
    baggage: '30kg',
    cabinBaggage: '8kg',
    refundable: true,
  },

  // International flights
  {
    id: 'INT1001',
    airline: 'Emirates',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2020/03/Emirates-Logo-700x394.png',
    from: 'New York (JFK)',
    to: 'Dubai (DXB)',
    departTime: '10:40',
    arriveTime: '08:10',
    duration: '12h 30m',
    stops: 0,
    price: 1299,
    basePrice: 1299,
    baseCurrency: 'EUR',
    available: 10,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'EK 202',
    aircraft: 'Airbus A380',
    terminal: 'T4',
    baggage: '30kg',
    cabinBaggage: '8kg',
    refundable: true,
  },
  {
    id: 'INT1002',
    airline: 'Lufthansa',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2020/10/Lufthansa-Logo-700x394.png',
    from: 'London (LHR)',
    to: 'Frankfurt (FRA)',
    departTime: '08:05',
    arriveTime: '10:50',
    duration: '1h 45m',
    stops: 0,
    price: 299,
    basePrice: 299,
    baseCurrency: 'EUR',
    available: 15,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'LH 901',
    aircraft: 'Airbus A320',
    terminal: 'T2',
    baggage: '23kg',
    cabinBaggage: '8kg',
    refundable: true,
  },
  {
    id: 'INT1003',
    airline: 'Singapore Airlines',
    airlineLogo: 'https://companieslogo.com/img/orig/C6L.SI_BIG-f66fd8ac.png?t=1720244491',
    from: 'Singapore (SIN)',
    to: 'Tokyo (NRT)',
    departTime: '09:25',
    arriveTime: '17:30',
    duration: '7h 05m',
    stops: 0,
    price: 899,
    basePrice: 899,
    baseCurrency: 'EUR',
    available: 7,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'SQ 638',
    aircraft: 'Boeing 777-300ER',
    terminal: 'T3',
    baggage: '30kg',
    cabinBaggage: '7kg',
    refundable: true,
  },
  {
    id: 'INT1004',
    airline: 'British Airways',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2021/02/British-Airways-Logo-700x394.png',
    from: 'London (LHR)',
    to: 'New York (JFK)',
    departTime: '11:05',
    arriveTime: '14:10',
    duration: '8h 05m',
    stops: 0,
    price: 799,
    basePrice: 799,
    baseCurrency: 'EUR',
    available: 3,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'BA 177',
    aircraft: 'Boeing 787-9',
    terminal: 'T5',
    baggage: '23kg',
    cabinBaggage: '8kg',
    refundable: true,
  },
  {
    id: 'INT1005',
    airline: 'Qatar Airways',
    airlineLogo: 'https://logos-world.net/wp-content/uploads/2020/03/Qatar-Airways-Logo.png',
    from: 'Paris (CDG)',
    to: 'Doha (DOH)',
    departTime: '15:55',
    arriveTime: '23:45',
    duration: '6h 50m',
    stops: 0,
    price: 699,
    basePrice: 699,
    baseCurrency: 'EUR',
    available: 9,
    domestic: false,
    departure: new Date(2023, 6, 15),
    flightNumber: 'QR 042',
    aircraft: 'Airbus A350-900',
    terminal: 'T1',
    baggage: '30kg',
    cabinBaggage: '7kg',
    refundable: true,
  },
];

const Flights = () => {
  const navigate = useNavigate();
  const [departureDate, setDepartureDate] = useState<Date | null>(new Date());
  const [returnDate, setReturnDate] = useState<Date | null>(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
  const [tripType, setTripType] = useState('roundtrip');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');
  const [flights, setFlights] = useState(MOCK_FLIGHTS);
  const [filteredFlights, setFilteredFlights] = useState(MOCK_FLIGHTS);
  const [sortBy, setSortBy] = useState('price');
  const [filterType, setFilterType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(true);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);

  const { currency, rates } = useCurrency();

  const popularDestinations = [
    { from: 'Delhi (DEL)', to: 'Mumbai (BOM)' },
    { from: 'London (LHR)', to: 'Paris (CDG)' },
    { from: 'New York (JFK)', to: 'Los Angeles (LAX)' },
    { from: 'Singapore (SIN)', to: 'Tokyo (NRT)' },
  ];

  // Add validation state
  const [formErrors, setFormErrors] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: ''
  });

  // Add validation function
  const validateForm = () => {
    const errors = {
      origin: '',
      destination: '',
      departureDate: '',
      returnDate: ''
    };
    let isValid = true;

    if (!origin.trim()) {
      errors.origin = 'Please enter departure city';
      isValid = false;
    }
    if (!destination.trim()) {
      errors.destination = 'Please enter arrival city';
      isValid = false;
    }
    if (!departureDate) {
      errors.departureDate = 'Please select departure date';
      isValid = false;
    }
    if (tripType === 'roundtrip' && !returnDate) {
      errors.returnDate = 'Please select return date';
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

  // Run on initial load to sort flights
  useEffect(() => {
    handleSort('price');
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
      let results = [...MOCK_FLIGHTS];
      
      // Apply filtering based on search params (just for demo)
      if (origin && destination) {
        results = results.filter(flight => 
          flight.from.toLowerCase().includes(origin.toLowerCase()) && 
          flight.to.toLowerCase().includes(destination.toLowerCase())
        );
      } else if (origin) {
        results = results.filter(flight => 
          flight.from.toLowerCase().includes(origin.toLowerCase())
        );
      } else if (destination) {
        results = results.filter(flight => 
          flight.to.toLowerCase().includes(destination.toLowerCase())
        );
      }
      
      setFilteredFlights(results);
      setFlights(results);
      setSearchPerformed(true);
      setLoading(false);
    }, 1000);
  };

  const handleSort = (type: string) => {
    setSortBy(type);
    let sorted = [...filteredFlights];
    
    switch (type) {
      case 'price':
        sorted.sort((a, b) => {
          // Convert prices to the same currency for comparison
          const aPrice = a.baseCurrency === 'EUR' ? a.price * (rates['INR'] / rates['EUR']) : a.price;
          const bPrice = b.baseCurrency === 'EUR' ? b.price * (rates['INR'] / rates['EUR']) : b.price;
          return aPrice - bPrice;
        });
        break;
      case 'duration':
        sorted.sort((a, b) => {
          const aDuration = parseInt(a.duration.split('h')[0]) * 60 + parseInt(a.duration.split('h')[1].replace('m', '').trim());
          const bDuration = parseInt(b.duration.split('h')[0]) * 60 + parseInt(b.duration.split('h')[1].replace('m', '').trim());
          return aDuration - bDuration;
        });
        break;
      case 'departure':
        sorted.sort((a, b) => {
          const aTime = parseInt(a.departTime.replace(':', ''));
          const bTime = parseInt(b.departTime.replace(':', ''));
          return aTime - bTime;
        });
        break;
      default:
        break;
    }
    
    setFilteredFlights(sorted);
  };

  const handleFilter = (type: string) => {
    setFilterType(type);
    let filtered = [...flights];
    
    switch (type) {
      case 'nonstop':
        filtered = filtered.filter(flight => flight.stops === 0);
        break;
      case 'domestic':
        filtered = filtered.filter(flight => flight.domestic);
        break;
      case 'international':
        filtered = filtered.filter(flight => !flight.domestic);
        break;
      case 'refundable':
        filtered = filtered.filter(flight => flight.refundable);
        break;
      case 'all':
      default:
        // No filtering
        break;
    }
    
    setFilteredFlights(filtered);
  };

  const handlePopularDestination = (from: string, to: string) => {
    setOrigin(from.split(' ')[0]);
    setDestination(to.split(' ')[0]);
  };

  const handleSwapLocations = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleBookNow = (flight: any) => {
    // Store selected flight details in localStorage for the checkout page
    localStorage.setItem('selectedFlight', JSON.stringify(flight));
    console.log('Navigating to checkout with flight:', flight.id);
    // Navigate to checkout page with the flight ID as parameter
    navigate('/checkout', { state: { flightId: flight.id, flightDetails: flight } });
  };

  const handlePriceRangeChange = (value: [number, number]) => {
    setPriceRange(value);
    let filtered = [...flights];
    filtered = filtered.filter(flight => {
      const price = flight.baseCurrency === 'EUR' ? flight.price * (rates['INR'] / rates['EUR']) : flight.price;
      return price >= value[0] && price <= value[1];
    });
    setFilteredFlights(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax Effect and Blending */}
      <div className="relative h-screen overflow-hidden">
        {/* Background image with opacity */}
        <div className="absolute inset-0 bg-cover bg-center z-0" 
          style={{
            backgroundImage: `url(${getHeroImage('flights')})`,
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
            <TranslatedText text="Find Your Perfect Flight" as="span" />
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light">
            <TranslatedText text="Compare and book flights with flexibility and ease for your next travel adventure." as="span" />
          </p>
        </div>
      </div>

      {/* Search Section - positioned above the hero image but visually in the same spot */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-44 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-visible backdrop-blur-xl">
          <div className="p-6 md:p-8 border-b border-gray-100">
            <div className="flex mb-6">
              <button 
                className={`px-6 py-2 rounded-md mr-3 ${tripType === 'roundtrip' ? 'bg-black text-white' : 'bg-gray-100'}`}
                onClick={() => setTripType('roundtrip')}
              >
                <TranslatedText text="Round Trip" as="span" />
              </button>
              <button 
                className={`px-6 py-2 rounded-md mr-3 ${tripType === 'oneway' ? 'bg-black text-white' : 'bg-gray-100'}`}
                onClick={() => setTripType('oneway')}
              >
                <TranslatedText text="One Way" as="span" />
              </button>
              <button 
                className={`px-6 py-2 rounded-md ${tripType === 'multicity' ? 'bg-black text-white' : 'bg-gray-100'}`}
                onClick={() => setTripType('multicity')}
              >
                <TranslatedText text="Multi-City" as="span" />
              </button>
            </div>

            <form onSubmit={handleSearch}>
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
                      className={`pl-10 w-full border ${formErrors.origin ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                      value={origin}
                      onChange={(e) => {
                        setOrigin(e.target.value);
                        if (formErrors.origin) {
                          setFormErrors(prev => ({ ...prev, origin: '' }));
                        }
                      }}
                    />
                    {formErrors.origin && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.origin}</p>
                    )}
                  </div>
                </div>

                {/* Swap Button - Fixed positioning */}
                <div className="hidden lg:block" style={{ position: 'relative', zIndex: 10 }}>
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <button 
                      type="button"
                      className="bg-gray-200 rounded-full p-2 hover:bg-gray-300 focus:outline-none"
                      onClick={handleSwapLocations}
                    >
                      <FaExchangeAlt className="text-gray-600" />
                    </button>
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
                      className={`pl-10 w-full border ${formErrors.destination ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        if (formErrors.destination) {
                          setFormErrors(prev => ({ ...prev, destination: '' }));
                        }
                      }}
                    />
                    {formErrors.destination && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.destination}</p>
                    )}
                  </div>
                </div>
                
                <div className="col-span-1">
                  <label className="block text-xs text-gray-500 uppercase mb-2">
                    <TranslatedText text="Departure" as="span" />
                  </label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <DatePicker
                      selected={departureDate}
                      onChange={(date: Date | null) => {
                        setDepartureDate(date);
                        if (formErrors.departureDate) {
                          setFormErrors(prev => ({ ...prev, departureDate: '' }));
                        }
                      }}
                      className={`pl-10 w-full border ${formErrors.departureDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                    />
                    {formErrors.departureDate && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.departureDate}</p>
                    )}
                  </div>
                </div>
                
                {tripType === 'roundtrip' && (
                  <div className="col-span-1">
                    <label className="block text-xs text-gray-500 uppercase mb-2">
                      <TranslatedText text="Return" as="span" />
                    </label>
                    <div className="relative">
                      <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <DatePicker
                        selected={returnDate}
                        onChange={(date: Date | null) => {
                          setReturnDate(date);
                          if (formErrors.returnDate) {
                            setFormErrors(prev => ({ ...prev, returnDate: '' }));
                          }
                        }}
                        className={`pl-10 w-full border ${formErrors.returnDate ? 'border-red-300' : 'border-gray-300'} rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20`}
                      />
                      {formErrors.returnDate && (
                        <p className="mt-1 text-sm text-red-600">{formErrors.returnDate}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="col-span-1">
                  <label className="block text-xs text-gray-500 uppercase mb-2">
                    <TranslatedText text="Passengers" as="span" />
                  </label>
                  <select 
                    className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 
                          <TranslatedText text="Passenger" as="span" /> : 
                          <TranslatedText text="Passengers" as="span" />
                        }
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="col-span-1">
                  <label className="block text-xs text-gray-500 uppercase mb-2">
                    <TranslatedText text="Cabin Class" as="span" />
                  </label>
                  <select 
                    className="w-full border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-black/20"
                    value={cabinClass}
                    onChange={(e) => setCabinClass(e.target.value)}
                  >
                    <option value="economy">
                      <TranslatedText text="Economy" as="span" />
                    </option>
                    <option value="premium">
                      <TranslatedText text="Premium Economy" as="span" />
                    </option>
                    <option value="business">
                      <TranslatedText text="Business" as="span" />
                    </option>
                    <option value="first">
                      <TranslatedText text="First Class" as="span" />
                    </option>
                  </select>
                </div>
                
                <div className="col-span-1">
                  <label className="block text-xs text-gray-500 uppercase mb-2">⁠</label>
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3 px-4 rounded-md hover:bg-gray-900 transition-colors"
                  >
                    {loading ? 
                      <TranslatedText text="Searching..." as="span" /> : 
                      <TranslatedText text="Search Flights" as="span" />
                    }
                  </button>
                </div>
              </div>
            </form>
            
            {/* Popular Destinations */}
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                <TranslatedText text="Popular Routes:" as="span" />
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularDestinations.map((dest, index) => (
                  <button
                    key={index}
                    onClick={() => handlePopularDestination(dest.from, dest.to)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600"
                  >
                    {dest.from.split(' ')[0]} → {dest.to.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Position the floating elements below the search section */}
      <div className="relative">
        {/* Floating decorative elements */}
        <FloatingElement icon={FaPlane} delay={0} size="lg" position="top-10 left-10" />
        <FloatingElement icon={FaGlobeAmericas} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaSuitcase} delay={2} size="lg" position="bottom-[300px] left-20" />
        <FloatingElement icon={FaPassport} delay={3} size="sm" position="bottom-[400px] right-10" />
        <FloatingElement icon={FaCompass} delay={4} size="md" position="top-60 left-[5%]" />
        <FloatingElement icon={FaTicketAlt} delay={5} size="sm" position="bottom-[500px] left-[15%]" />
        <FloatingElement icon={FaCloudSun} delay={6} size="md" position="top-[200px] right-[10%]" />
        <FloatingElement icon={FaPlane} delay={7} size="lg" position="bottom-[600px] right-[5%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={8} size="md" position="top-[300px] left-[25%]" />
        <FloatingElement icon={FaSuitcase} delay={9} size="sm" position="top-[450px] right-[25%]" />
        
        {/* Add more floating elements to fill in the empty spaces */}
        <FloatingElement icon={FaBed} delay={1.5} size="sm" position="top-[150px] left-[35%]" />
        <FloatingElement icon={FaUmbrella} delay={2.5} size="md" position="top-[250px] right-[35%]" />
        <FloatingElement icon={FaCar} delay={3.5} size="sm" position="bottom-[350px] left-[40%]" />
        <FloatingElement icon={FaShip} delay={4.5} size="lg" position="bottom-[450px] right-[30%]" />
        <FloatingElement icon={FaCoffee} delay={5.5} size="sm" position="top-[350px] left-[50%]" />
        <FloatingElement icon={FaCamera} delay={6.5} size="md" position="top-[500px] right-[40%]" />
        <FloatingElement icon={FaMountain} delay={7.5} size="lg" position="bottom-[550px] left-[30%]" />
        <FloatingElement icon={FaSearch} delay={8.5} size="sm" position="bottom-[200px] right-[45%]" />
        <FloatingElement icon={FaWifi} delay={9.5} size="md" position="top-[400px] left-[10%]" />
        <FloatingElement icon={FaMapMarked} delay={10.5} size="sm" position="top-[550px] right-[15%]" />
        
        {/* Fill in the middle sections */}
        <FloatingElement icon={FaPaperPlane} delay={1.2} size="sm" position="top-[180px] left-[18%]" />
        <FloatingElement icon={FaMapPin} delay={2.2} size="md" position="top-[280px] right-[18%]" />
        <FloatingElement icon={FaTicketAlt} delay={3.2} size="sm" position="bottom-[380px] left-[48%]" />
        <FloatingElement icon={FaCompass} delay={4.2} size="lg" position="bottom-[480px] right-[48%]" />
        <FloatingElement icon={FaPlane} delay={5.2} size="sm" position="top-[380px] left-[38%]" />
        <FloatingElement icon={FaSuitcase} delay={6.2} size="md" position="top-[520px] right-[52%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={7.2} size="sm" position="bottom-[520px] left-[42%]" />
        <FloatingElement icon={FaPassport} delay={8.2} size="md" position="bottom-[250px] right-[22%]" />
        <FloatingElement icon={FaCloudSun} delay={9.2} size="sm" position="top-[420px] left-[22%]" />
        <FloatingElement icon={FaPlane} delay={10.2} size="lg" position="top-[580px] right-[32%]" />

        {/* Results Section */}
        {searchPerformed && (
          <div className="max-w-7xl mx-auto px-4 py-8 mb-12 relative z-10">
            {/* Filters and Sort */}
            <div className="flex flex-col md:flex-row justify-between items-start mb-6">
              <div className="mb-4 md:mb-0 relative">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center bg-white py-2 px-4 rounded-md shadow mr-4 text-sm"
                >
                  <FaFilter className="mr-2" /> <TranslatedText text="Filters" as="span" />
                </button>
                {showFilters && (
                  <div className="absolute mt-2 bg-white p-4 rounded-md shadow-md z-50">
                    <h3 className="font-medium mb-2">
                      <TranslatedText text="Flight Type" as="span" />
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="all" 
                          name="filter" 
                          checked={filterType === 'all'} 
                          onChange={() => handleFilter('all')}
                          className="mr-2"
                        />
                        <label htmlFor="all">
                          <TranslatedText text="All Flights" as="span" />
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="nonstop" 
                          name="filter" 
                          checked={filterType === 'nonstop'} 
                          onChange={() => handleFilter('nonstop')}
                          className="mr-2"
                        />
                        <label htmlFor="nonstop">
                          <TranslatedText text="Non-stop Flights" as="span" />
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="domestic" 
                          name="filter" 
                          checked={filterType === 'domestic'} 
                          onChange={() => handleFilter('domestic')}
                          className="mr-2"
                        />
                        <label htmlFor="domestic">
                          <TranslatedText text="Domestic Flights" as="span" />
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="international" 
                          name="filter" 
                          checked={filterType === 'international'} 
                          onChange={() => handleFilter('international')}
                          className="mr-2"
                        />
                        <label htmlFor="international">
                          <TranslatedText text="International Flights" as="span" />
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="refundable" 
                          name="filter" 
                          checked={filterType === 'refundable'} 
                          onChange={() => handleFilter('refundable')}
                          className="mr-2"
                        />
                        <label htmlFor="refundable">
                          <TranslatedText text="Refundable Flights" as="span" />
                        </label>
                      </div>
                    </div>
                    <h3 className="font-medium mb-2">
                      <TranslatedText text="Price Range (per ticket)" as="span" />
                    </h3>
                    <div className="flex justify-between mb-2">
                      <span>{convertPrice(priceRange[0], 'INR')}</span>
                      <span>{convertPrice(priceRange[1], 'INR')}</span>
                    </div>
                    <RangeSlider 
                      min={0} 
                      max={200000} 
                      step={5000}
                      value={priceRange}
                      onInput={handlePriceRangeChange}
                      className="my-4"
                    />
                  </div>
                )}
              </div>
              <div className="flex">
                <div className="relative">
                  <select 
                    className="bg-white py-2 px-4 rounded-md shadow mr-2 text-sm appearance-none pr-8"
                    value={sortBy}
                    onChange={(e) => handleSort(e.target.value)}
                  >
                    <option value="price">
                      <TranslatedText text="Price: Low to High" as="span" />
                    </option>
                    <option value="duration">
                      <TranslatedText text="Duration: Shortest" as="span" />
                    </option>
                    <option value="departure">
                      <TranslatedText text="Departure: Earliest" as="span" />
                    </option>
                  </select>
                  <FaSortAmountDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-600">
                {filteredFlights.length} {filteredFlights.length === 1 ? 
                  <TranslatedText text="flight" as="span" /> : 
                  <TranslatedText text="flights" as="span" />
                } found
                {origin && destination && ` from ${origin} to ${destination}`}
              </p>
            </div>

            {/* Flights List */}
            <div className="space-y-4">
              {filteredFlights.length > 0 ? (
                filteredFlights.map((flight) => (
                  <div key={flight.id} className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row justify-between">
                      {/* Airline & Flight Info */}
                      <div className="flex items-center mb-4 md:mb-0 md:w-1/5">
                        <img src={flight.airlineLogo} alt={flight.airline} className="w-12 h-12 object-contain mr-4" />
                        <div>
                          <h3 className="font-medium">{flight.airline}</h3>
                          <p className="text-xs text-gray-500">{flight.flightNumber}</p>
                          <p className="text-xs text-gray-500">{flight.aircraft}</p>
                        </div>
                      </div>

                      {/* Flight Details */}
                      <div className="flex-1 flex flex-col md:flex-row items-center justify-between md:w-4/5">
                        {/* Departure */}
                        <div className="text-center md:text-left mb-3 md:mb-0">
                          <p className="text-xl font-medium">{flight.departTime}</p>
                          <p className="text-sm text-gray-500">{flight.from}</p>
                          <p className="text-xs text-gray-400">
                            <TranslatedText text="Terminal" as="span" /> {flight.terminal}
                          </p>
                        </div>

                        {/* Flight Path */}
                        <div className="flex flex-col items-center mb-3 md:mb-0">
                          <p className="text-sm text-gray-500">{flight.duration}</p>
                          <div className="flex items-center my-1">
                            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                            <div className="h-0.5 w-24 md:w-32 bg-gray-300 mx-1 relative">
                              <FaPlane size={12} className="text-gray-400 absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2" />
                            </div>
                            <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                          </div>
                          <p className="text-xs text-gray-400">
                            {flight.stops === 0 ? 
                              <TranslatedText text="Nonstop" as="span" /> : 
                              `${flight.stops} ${flight.stops > 1 ? 
                                <TranslatedText text="stops" as="span" /> : 
                                <TranslatedText text="stop" as="span" />
                              }`
                            }
                          </p>
                        </div>

                        {/* Arrival */}
                        <div className="text-center md:text-right mb-3 md:mb-0">
                          <p className="text-xl font-medium">{flight.arriveTime}</p>
                          <p className="text-sm text-gray-500">{flight.to}</p>
                          <p className="text-xs text-gray-400">
                            {departureDate && departureDate.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}
                          </p>
                        </div>

                        {/* Price and Book */}
                        <div className="flex flex-col items-center md:items-end">
                          <p className="text-xl font-bold">
                            {convertPrice(flight.price, flight.baseCurrency)}
                          </p>
                          <p className="text-xs text-gray-400 mb-2">
                            <TranslatedText text="per person" as="span" />
                          </p>
                          <button className="bg-black text-white py-2 px-6 rounded-md hover:bg-gray-800 transition-colors" onClick={() => handleBookNow(flight)}>
                            <TranslatedText text="Book Now" as="span" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap justify-between text-sm text-gray-500">
                      <div className="flex items-center mr-4 mb-2">
                        <FaSuitcase className="mr-1 text-gray-400" /> 
                        <span>
                          <TranslatedText text="Baggage:" as="span" /> {flight.baggage} check-in, {flight.cabinBaggage} cabin
                        </span>
                      </div>
                      <div className="flex items-center mr-4 mb-2">
                        <FaRegClock className="mr-1 text-gray-400" /> 
                        <span>
                          {flight.refundable ? 
                            <TranslatedText text="Refundable" as="span" /> : 
                            <TranslatedText text="Non-refundable" as="span" />
                          }
                        </span>
                      </div>
                      <div className="mb-2">
                        <span className="text-gray-400">
                          <TranslatedText text="Available seats:" as="span" /> {flight.available}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <p className="text-xl text-gray-500">
                    <TranslatedText text="No flights found matching your criteria" as="span" />
                  </p>
                  <p className="text-gray-400 mt-2">
                    <TranslatedText text="Try adjusting your search parameters" as="span" />
                  </p>
                </div>
              )}
            </div>

            {/* Travel Tips */}
            <div className="mt-12 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-light mb-4">
                <TranslatedText text="Travel Tips" as="span" />
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-medium mb-2">
                    <TranslatedText text="Book in Advance" as="span" />
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <TranslatedText text="Booking 3-4 weeks in advance can help you find the best deals on flights, especially for popular routes." as="span" />
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">
                    <TranslatedText text="Be Flexible" as="span" />
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <TranslatedText text="Being flexible with your travel dates can save you money. Flights on Tuesdays and Wednesdays are often cheaper." as="span" />
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">
                    <TranslatedText text="Check for Promotions" as="span" />
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <TranslatedText text="Sign up for airline newsletters to receive information about flash sales and special promotions." as="span" />
                  </p>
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
    </div>
  );
};

export default Flights; 