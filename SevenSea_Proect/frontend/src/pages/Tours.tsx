import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaSortAmountDown, FaStar, FaUsers, FaGlobeAmericas, FaHiking, FaUmbrellaBeach, FaMountain, FaUtensils, FaFilter, FaRoute, FaWalking, FaUmbrella, FaPlane, FaCompass, FaPassport, FaTicketAlt, FaCloudSun, FaBed, FaCar, FaShip, FaCoffee, FaCamera, FaSearch as FaSearchIcon, FaWifi, FaMapMarked, FaPaperPlane, FaMapPin, FaChevronUp, FaChevronDown, FaUserTie } from 'react-icons/fa';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCurrency } from '../context/CurrencyContext';
import { motion } from 'framer-motion';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../range-slider-overrides.css';
import { getHeroImage } from '../utils/heroImages';
import ItemModal from '../components/ItemModal';
import { Advisor } from '../services/advisor.service';
import { AdvisorModal } from '../components/AdvisorModal';
import { useNavigate } from 'react-router-dom';
import TranslatedText from '../components/TranslatedText';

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

// Mock data for tours
const MOCK_TOURS = [
  {
    id: 'tour001',
    name: 'Himalayan Trek and Cultural Expedition',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1000',
    location: 'Nepal & Northern India',
    rating: 4.8,
    reviews: 145,
    price: 56000,
    currency: 'INR',
    duration: 12,
    durationUnit: 'days',
    groupSize: '5-15',
    tourType: 'adventure',
    description: 'Embark on an unforgettable journey through the majestic Himalayas, exploring ancient temples and remote villages.',
    highlights: ['Trekking in Annapurna', 'Traditional homestays', 'Cultural ceremonies', 'Local cuisine workshops'],
    includes: ['Accommodation', 'Most meals', 'Local guide', 'Permits', 'Transportation'],
    difficulty: 'moderate',
    spotsLeft: 7,
  },
  {
    id: 'tour002',
    name: 'Golden Triangle Cultural Tour',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1000',
    location: 'Delhi, Agra, Jaipur',
    rating: 4.6,
    reviews: 234,
    price: 32000,
    currency: 'INR',
    duration: 7,
    durationUnit: 'days',
    groupSize: '4-20',
    tourType: 'cultural',
    description: 'Explore India\'s iconic Golden Triangle, visiting historic monuments, palaces, and experiencing rich cultural heritage.',
    highlights: ['Taj Mahal sunrise', 'Amber Fort', 'Old Delhi heritage walk', 'Handicraft workshops'],
    includes: ['4-star accommodation', 'Daily breakfast', 'Private transportation', 'Local guides', 'Monument fees'],
    difficulty: 'easy',
    spotsLeft: 12,
  },
  {
    id: 'tour003',
    name: 'Kerala Backwaters and Wildlife',
    image: 'https://overseastravel.ae/wp-content/uploads/2023/10/f8ccb1f5c85e6cba4b70b879ac5f4e13-chinese-fishing-nets.jpg',
    location: 'Kerala, South India',
    rating: 4.9,
    reviews: 178,
    price: 45000,
    currency: 'INR',
    duration: 9,
    durationUnit: 'days',
    groupSize: '2-12',
    tourType: 'nature',
    description: 'Experience the tranquil backwaters, lush tea plantations, and diverse wildlife of God\'s own country.',
    highlights: ['Houseboat overnight stay', 'Periyar Wildlife Sanctuary', 'Ayurvedic treatments', 'Spice plantation tour'],
    includes: ['Luxury accommodation', 'All meals', 'Private transfers', 'Experienced naturalist', 'Boat cruises'],
    difficulty: 'easy',
    spotsLeft: 4,
  },
  {
    id: 'tour004',
    name: 'Italian Cuisine & Culture Tour',
    image: 'https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1000',
    location: 'Rome, Florence, Venice',
    rating: 4.7,
    reviews: 312,
    price: 350,
    currency: 'EUR',
    duration: 10,
    durationUnit: 'days',
    groupSize: '6-16',
    tourType: 'culinary',
    description: 'A delicious journey through Italy\'s iconic cities, combining sightseeing with authentic cooking classes and wine tastings.',
    highlights: ['Pasta making in Rome', 'Tuscan wine tour', 'Venetian cicchetti crawl', 'Gelato masterclass'],
    includes: ['Boutique hotels', 'Daily breakfast', 'Selected meals', 'Transportation', 'Cooking classes'],
    difficulty: 'easy',
    spotsLeft: 8,
  },
  {
    id: 'tour005',
    name: 'Amazon Jungle Expedition',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/0a/4c/4f/d6.jpg',
    location: 'Peru, South America',
    rating: 4.8,
    reviews: 156,
    price: 420,
    currency: 'EUR',
    duration: 8,
    durationUnit: 'days',
    groupSize: '4-12',
    tourType: 'adventure',
    description: 'Discover the incredible biodiversity of the Amazon rainforest with expert guides in this immersive experience.',
    highlights: ['Canopy walkways', 'Night wildlife spotting', 'Indigenous community visits', 'River safaris'],
    includes: ['Eco-lodge accommodation', 'All meals', 'Transportation', 'Local guides', 'Conservation contribution'],
    difficulty: 'moderate',
    spotsLeft: 6,
  },
  {
    id: 'tour006',
    name: 'Japanese Heritage & Hot Springs',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1000',
    location: 'Tokyo, Kyoto, Hakone',
    rating: 4.9,
    reviews: 203,
    price: 480,
    currency: 'EUR',
    duration: 14,
    durationUnit: 'days',
    groupSize: '4-14',
    tourType: 'cultural',
    description: 'Immerse yourself in Japanese culture from ancient temples to modern cities, with relaxing onsen experiences.',
    highlights: ['Kyoto temple tour', 'Mt. Fuji views', 'Traditional ryokan stay', 'Sushi making class'],
    includes: ['Mixed accommodation', 'Breakfast daily', 'Selected meals', 'Bullet train passes', 'Tea ceremony'],
    difficulty: 'easy',
    spotsLeft: 2,
  },
];

// Mock data for adventures
const MOCK_ADVENTURES = [
  {
    id: 'adv001',
    name: 'River Rafting in Rishikesh',
    image: 'https://cdn.pixabay.com/photo/2014/03/23/19/57/rafting-293542_1280.jpg',
    location: 'Rishikesh, Uttarakhand',
    rating: 4.9,
    reviews: 312,
    price: 2500,
    currency: 'INR',
    duration: 1,
    durationUnit: 'day',
    groupSize: '4-8',
    adventureType: 'Water',
    description: 'Experience thrilling white water rafting in the holy city of Rishikesh.',
    highlights: ['Grade 3 Rapids', 'Safety Equipment', 'Expert Guides', 'Riverside Camping'],
    includes: ['Equipment', 'Safety gear', 'Expert guide', 'Transportation', 'Lunch'],
    difficulty: 'moderate',
    spotsLeft: 12,
  },
  {
    id: 'adv002',
    name: 'Trekking to Valley of Flowers',
    image: 'https://cdn.pixabay.com/photo/2023/01/11/19/53/hiking-7712678_1280.jpg',
    location: 'Uttarakhand',
    rating: 4.8,
    reviews: 245,
    price: 15000,
    currency: 'INR',
    duration: 6,
    durationUnit: 'days',
    groupSize: '6-12',
    adventureType: 'Mountain',
    description: 'Trek through the beautiful Valley of Flowers National Park.',
    highlights: ['Alpine meadows', 'Rare flowers', 'Himalayan views', 'Camping'],
    includes: ['Accommodation', 'Meals', 'Guide', 'Permits', 'Transportation'],
    difficulty: 'moderate',
    spotsLeft: 8,
  },
  {
    id: 'adv003',
    name: 'Leh-Ladakh Bike Trip',
    image: 'https://media1.thrillophilia.com/filestore/kos0g3im7771oql4t83jxdw92dds_ladakh.jpg?h=382&w=auto&dpr=1.25',
    location: 'Ladakh',
    rating: 4.9,
    reviews: 178,
    price: 35000,
    currency: 'INR',
    duration: 10,
    durationUnit: 'days',
    groupSize: '4-8',
    adventureType: 'Land',
    description: 'Experience the thrill of biking through the high passes of Ladakh.',
    highlights: ['High altitude passes', 'Mountain lakes', 'Buddhist monasteries', 'Local culture'],
    includes: ['Bike rental', 'Accommodation', 'Meals', 'Support vehicle', 'Guide'],
    difficulty: 'challenging',
    spotsLeft: 6,
  },
  {
    id: 'adv004',
    name: 'Paragliding in Bir Billing',
    image: 'https://cdn.pixabay.com/photo/2018/04/21/15/58/paragliding-3338748_1280.jpg',
    location: 'Himachal Pradesh',
    rating: 4.7,
    reviews: 156,
    price: 3500,
    currency: 'INR',
    duration: 1,
    durationUnit: 'day',
    groupSize: '1-4',
    adventureType: 'Air',
    description: 'Soar through the skies with professional paragliding instructors.',
    highlights: ['Tandem flights', 'Professional instructors', 'Safety briefing', 'Video recording'],
    includes: ['Equipment', 'Instructor', 'Transportation', 'Certificate'],
    difficulty: 'easy',
    spotsLeft: 4,
  },
  {
    id: 'adv005',
    name: 'Scuba Diving in Andaman',
    image: 'https://cdn.pixabay.com/photo/2017/05/08/20/50/sub-2296460_1280.jpg',
    location: 'Andaman Islands',
    rating: 4.9,
    reviews: 203,
    price: 12000,
    currency: 'INR',
    duration: 3,
    durationUnit: 'days',
    groupSize: '2-6',
    adventureType: 'Water',
    description: 'Discover the underwater world of the Andaman Islands.',
    highlights: ['Coral reefs', 'Marine life', 'Professional training', 'Equipment provided'],
    includes: ['Training', 'Equipment', 'Accommodation', 'Meals', 'Transportation'],
    difficulty: 'moderate',
    spotsLeft: 8,
  },
  {
    id: 'adv006',
    name: 'Sand Dune Bashing in Jaisalmer',
    image: 'https://www.palaceonwheelsindia.org/blog/wp-content/uploads/2018/02/Camel-Safari-Jaisalmer.png',
    location: 'Rajasthan',
    rating: 4.6,
    reviews: 167,
    price: 2000,
    currency: 'INR',
    duration: 1,
    durationUnit: 'day',
    groupSize: '2-4',
    adventureType: 'Land',
    description: 'Experience the thrill of dune bashing in the Thar Desert.',
    highlights: ['Desert safari', 'Sunset views', 'Cultural experience', 'Photography'],
    includes: ['Vehicle', 'Driver', 'Refreshments', 'Desert camp visit'],
    difficulty: 'easy',
    spotsLeft: 10,
  }
];

interface Tour {
  id: string;
  name: string;
  image: string;
  location: string;
  description?: string;
  price: number;
  currency: string;
  duration: number;
  durationUnit: string;
  difficulty?: string;
  tourType?: string;
  rating: number;
  reviews: number;
  highlights?: string[];
  includes?: string[];
  groupSize: string;
  spotsLeft: number;
}

interface Adventure extends Tour {
  adventureType?: string;
  // Add any additional fields specific to adventures
}

interface SelectedItem extends Tour {
  itemType: 'tour' | 'hotel' | 'destination' | 'car' | 'bike' | 'flight' | 'adventure';
}

const Tours = () => {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [location, setLocation] = useState('');
  const [duration, setDuration] = useState('any');
  const [travellers, setTravellers] = useState(2);
  const [tours, setTours] = useState(MOCK_TOURS);
  const [adventures, setAdventures] = useState(MOCK_ADVENTURES);
  const [filteredTours, setFilteredTours] = useState(MOCK_TOURS);
  const [filteredAdventures, setFilteredAdventures] = useState(MOCK_ADVENTURES);
  const [sortBy, setSortBy] = useState('recommended');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [tourTypes, setTourTypes] = useState<string[]>([]);
  const [difficultyLevels, setDifficultyLevels] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(true);
  const [activeTab, setActiveTab] = useState<'tours' | 'adventures'>('tours');
  const [searchType, setSearchType] = useState<'tours' | 'adventures'>('tours');
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [selectedAdvisor, setSelectedAdvisor] = useState<Advisor | null>(null);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);
  const [selectedItemForAdvisor, setSelectedItemForAdvisor] = useState<SelectedItem | null>(null);

  const { currency, rates } = useCurrency();

  const popularDestinations = [
    'India',
    'Italy',
    'Japan',
    'Peru',
    'Thailand',
    'New Zealand',
  ];

  const navigate = useNavigate();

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

  // Initialize sorting
  useEffect(() => {
    handleSort('recommended');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let tourResults = [...MOCK_TOURS];
      let adventureResults = [...MOCK_ADVENTURES];
      
      // Apply filtering based on search params
      if (location) {
        tourResults = tourResults.filter(tour => 
          tour.location.toLowerCase().includes(location.toLowerCase())
        );
        adventureResults = adventureResults.filter(adventure => 
          adventure.location.toLowerCase().includes(location.toLowerCase())
        );
      }
      
      // Filter by duration
      if (duration !== 'any') {
        switch(duration) {
          case 'short':
            tourResults = tourResults.filter(tour => tour.duration <= 7);
            adventureResults = adventureResults.filter(adv => adv.duration <= 3);
            break;
          case 'medium':
            tourResults = tourResults.filter(tour => tour.duration > 7 && tour.duration <= 14);
            adventureResults = adventureResults.filter(adv => adv.duration > 3 && adv.duration <= 7);
            break;
          case 'long':
            tourResults = tourResults.filter(tour => tour.duration > 14);
            adventureResults = adventureResults.filter(adv => adv.duration > 7);
            break;
        }
      }
      
      setTours(tourResults);
      setAdventures(adventureResults);
      setFilteredTours(tourResults);
      setFilteredAdventures(adventureResults);
      setLoading(false);
      setSearchPerformed(true);
      
      // Set active tab based on search type
      setActiveTab(searchType);
    }, 800);
  };

  const handleSort = (type: string) => {
    let sortedTours = [...filteredTours];
    let sortedAdventures = [...filteredAdventures];
    
    if (type === 'price_asc') {
      sortedTours.sort((a, b) => a.price - b.price);
      sortedAdventures.sort((a, b) => a.price - b.price);
    } else if (type === 'price_desc') {
      sortedTours.sort((a, b) => b.price - a.price);
      sortedAdventures.sort((a, b) => b.price - a.price);
    } else if (type === 'rating') {
      sortedTours.sort((a, b) => b.rating - a.rating);
      sortedAdventures.sort((a, b) => b.rating - a.rating);
    }
    
    setSortBy(type);
    setFilteredTours(sortedTours);
    setFilteredAdventures(sortedAdventures);
  };

  const handleTourTypeFilter = (type: string) => {
    if (tourTypes.includes(type)) {
      setTourTypes(tourTypes.filter(t => t !== type));
    } else {
      setTourTypes([...tourTypes, type]);
    }
  };

  const handleDifficultyFilter = (level: string) => {
    const updatedLevels = [...difficultyLevels];
    
    if (updatedLevels.includes(level)) {
      const index = updatedLevels.indexOf(level);
      updatedLevels.splice(index, 1);
    } else {
      updatedLevels.push(level);
    }
    
    setDifficultyLevels(updatedLevels);
    applyFilters(tourTypes, updatedLevels, priceRange);
  };

  const applyFilters = (
    types: string[], 
    difficulties: string[], 
    prices: [number, number]
  ) => {
    let filteredTourResults = [...tours];
    let filteredAdventureResults = [...adventures];
    
    // Apply type filters
    if (types.length > 0) {
      if (activeTab === 'tours') {
        filteredTourResults = filteredTourResults.filter(tour => 
          types.includes(tour.tourType)
        );
      } else {
        filteredAdventureResults = filteredAdventureResults.filter(adventure => 
          types.includes(adventure.adventureType)
        );
      }
    }
    
    // Apply difficulty filters
    if (difficulties.length > 0) {
      filteredTourResults = filteredTourResults.filter(tour => 
        difficulties.includes(tour.difficulty)
      );
      filteredAdventureResults = filteredAdventureResults.filter(adventure => 
        difficulties.includes(adventure.difficulty)
      );
    }
    
    // Apply price range filter
    filteredTourResults = filteredTourResults.filter(tour => 
      tour.price >= prices[0] && tour.price <= prices[1]
    );
    filteredAdventureResults = filteredAdventureResults.filter(adventure => 
      adventure.price >= prices[0] && adventure.price <= prices[1]
    );
    
    setFilteredTours(filteredTourResults);
    setFilteredAdventures(filteredAdventureResults);
  };

  const handlePriceRangeChange = (range: [number, number]) => {
    setPriceRange(range);
    applyFilters(tourTypes, difficultyLevels, range);
  };

  const handlePopularDestination = (dest: string) => {
    setLocation(dest);
  };

  // Render tour type icon
  const renderTourTypeIcon = (type: string) => {
    switch (type) {
      case 'adventure':
        return <FaHiking />;
      case 'cultural':
        return <FaGlobeAmericas />;
      case 'nature':
        return <FaMountain />;
      case 'culinary':
        return <FaUtensils />;
      case 'beach':
        return <FaUmbrellaBeach />;
      default:
        return <FaGlobeAmericas />;
    }
  };

  // Render difficulty badge
  const renderDifficultyBadge = (difficulty: string) => {
    let bgColor;
    switch (difficulty) {
      case 'easy':
        bgColor = 'bg-green-100 text-green-800';
        break;
      case 'moderate':
        bgColor = 'bg-yellow-100 text-yellow-800';
        break;
      case 'challenging':
        bgColor = 'bg-orange-100 text-orange-800';
        break;
      case 'difficult':
        bgColor = 'bg-red-100 text-red-800';
        break;
      default:
        bgColor = 'bg-gray-100 text-gray-800';
    }
    
    return (
      <span className={`text-xs px-2 py-1 rounded ${bgColor} capitalize`}>
        {difficulty}
      </span>
    );
  };

  // Render star rating
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {Array(5).fill(0).map((_, index) => (
          <FaStar
            key={index}
            className={index < Math.floor(rating) ? "text-yellow-500" : "text-gray-300"}
            size={14}
          />
        ))}
        <span className="ml-1 text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
    );
  };

  const handleTourClick = (tour: Tour) => {
    const selectedItem: SelectedItem = {
      ...tour,
      itemType: 'tour'
    };
    setSelectedItem(selectedItem);
    
    // Calculate advisor fee if applicable
    const advisorFee = selectedAdvisor && selectedAdvisor.location === tour.location ? selectedAdvisor.fees : 0;
    console.log('Selected advisor:', selectedAdvisor);
    console.log('Advisor fee:', advisorFee);
    
    // Format data for checkout page
    const tourBooking = {
      id: tour.id,
      type: 'tour',
      title: tour.name,
      image: tour.image,
      details: {
        date: startDate ? startDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) : 'Selected Date',
        location: tour.location,
        passengers: travellers,
        tourType: tour.tourType,
        difficulty: tour.difficulty,
        duration: `${tour.duration} ${tour.durationUnit}`,
        groupSize: tour.groupSize
      },
      pricing: {
        basePrice: tour.price,
        taxes: Math.round(tour.price * 0.18), // Example tax calculation (18%)
        fees: Math.round(tour.price * 0.05), // Example fees (5%)
        advisorFee: advisorFee,
        advisorName: selectedAdvisor && selectedAdvisor.location === tour.location ? selectedAdvisor.name : '',
        discount: 0,
        total: Math.round(tour.price * 1.23) + advisorFee, // Base + taxes + fees + advisor
        currency: tour.currency
      }
    };
    
    console.log('Tour booking data:', tourBooking);
    
    // Navigate to checkout page with tour details
    navigate('/checkout', { 
      state: { 
        itemDetails: tourBooking,
        advisorDetails: selectedAdvisor && selectedAdvisor.location === tour.location ? selectedAdvisor : null
      } 
    });
  };

  const handleAdventureClick = (adventure: Adventure) => {
    const selectedItem: SelectedItem = {
      ...adventure,
      itemType: 'adventure'
    };
    setSelectedItem(selectedItem);
    
    // Format data for checkout page
    const adventureBooking = {
      id: adventure.id,
      type: 'adventure',
      title: adventure.name,
      image: adventure.image,
      details: {
        date: startDate ? startDate.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'}) : 'Selected Date',
        location: adventure.location,
        passengers: travellers,
        adventureType: adventure.adventureType,
        difficulty: adventure.difficulty,
        duration: `${adventure.duration} ${adventure.durationUnit}`,
        groupSize: adventure.groupSize
      },
      pricing: {
        basePrice: adventure.price,
        taxes: Math.round(adventure.price * 0.18), // Example tax calculation (18%)
        fees: Math.round(adventure.price * 0.05), // Example fees (5%)
        advisorFee: selectedAdvisor && selectedAdvisor.location === adventure.location ? selectedAdvisor.fees : 0,
        advisorName: selectedAdvisor && selectedAdvisor.location === adventure.location ? selectedAdvisor.name : '',
        discount: 0,
        total: Math.round(adventure.price * 1.23) + (selectedAdvisor && selectedAdvisor.location === adventure.location ? selectedAdvisor.fees : 0), // Base + taxes + fees + advisor
        currency: adventure.currency
      }
    };
    
    // Navigate to checkout page with adventure details
    navigate('/checkout', { 
      state: { 
        itemDetails: adventureBooking,
        advisorDetails: selectedAdvisor && selectedAdvisor.location === adventure.location ? selectedAdvisor : null
      } 
    });
  };

  const handleAdvisorSelect = (advisor: Advisor) => {
    setSelectedAdvisor(advisor);
    setIsAdvisorModalOpen(false);
  };

  const handleAdvisorClick = (item: SelectedItem) => {
    setSelectedItemForAdvisor(item);
    setIsAdvisorModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Parallax Effect and Blending */}
      <div className="relative h-screen overflow-hidden">
        {/* Background image with opacity */}
        <div className="absolute inset-0 bg-cover bg-center z-0" 
          style={{
            backgroundImage: `url(${getHeroImage('tours')})`,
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
            <TranslatedText text="Discover Amazing Tours" as="span" />
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mb-12 font-light">
            <TranslatedText text="Explore the world with our curated selection of tours and adventures" as="span" />
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 -mt-44 mb-24">
        <div className="bg-white/95 shadow-2xl rounded-xl overflow-visible backdrop-blur-xl p-6 md:p-8">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="md:col-span-1">
                <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">Type</label>
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value as 'tours' | 'adventures')}
                  className="w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                >
                  <option value="tours">Tours</option>
                  <option value="adventures">Adventures</option>
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">Destination</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                  />
                </div>
              </div>
              <div className="md:col-span-1">
                <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">When</label>
                <div className="relative">
                  <DatePicker
                    selected={startDate}
                    onChange={(date: Date | null) => setStartDate(date)}
                    placeholderText="Select date"
                    className="w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                  />
                  <FaCalendarAlt className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>
              <div className="md:col-span-1">
                <label className="block text-xs text-gray-600 uppercase tracking-wide mb-2">Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-white/95 backdrop-blur-md border border-gray-200 py-3 px-4 outline-none focus:ring-2 focus:ring-black/50 rounded-md"
                >
                  <option value="any">Any duration</option>
                  <option value="short">Short (1-7 days)</option>
                  <option value="medium">Medium (8-14 days)</option>
                  <option value="long">Long (15+ days)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="hidden md:block">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Popular:</h3>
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
                {loading ? 'Searching...' : (<><FaSearch className="mr-2" /> Search</>)}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Position the floating elements below the search section */}
      <div className="relative">
        {/* Floating decorative elements */}
        <FloatingElement icon={FaMountain} delay={0} size="lg" position="top-10 left-10" />
        <FloatingElement icon={FaGlobeAmericas} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaWalking} delay={2} size="lg" position="bottom-[300px] left-20" />
        <FloatingElement icon={FaPassport} delay={3} size="sm" position="bottom-[400px] right-10" />
        <FloatingElement icon={FaCompass} delay={4} size="md" position="top-60 left-[5%]" />
        <FloatingElement icon={FaRoute} delay={5} size="sm" position="bottom-[500px] left-[15%]" />
        <FloatingElement icon={FaCloudSun} delay={6} size="md" position="top-[200px] right-[10%]" />
        <FloatingElement icon={FaUtensils} delay={7} size="lg" position="bottom-[600px] right-[5%]" />
        <FloatingElement icon={FaPlane} delay={8} size="md" position="top-[300px] left-[25%]" />
        <FloatingElement icon={FaUmbrellaBeach} delay={9} size="sm" position="top-[450px] right-[25%]" />
        
        {/* Add more floating elements to fill the empty spaces */}
        <FloatingElement icon={FaBed} delay={1.5} size="sm" position="top-[150px] left-[35%]" />
        <FloatingElement icon={FaUmbrella} delay={2.5} size="md" position="top-[250px] right-[35%]" />
        <FloatingElement icon={FaCar} delay={3.5} size="sm" position="bottom-[350px] left-[40%]" />
        <FloatingElement icon={FaShip} delay={4.5} size="lg" position="bottom-[450px] right-[30%]" />
        <FloatingElement icon={FaCoffee} delay={5.5} size="sm" position="top-[350px] left-[50%]" />
        <FloatingElement icon={FaCamera} delay={6.5} size="md" position="top-[500px] right-[40%]" />
        <FloatingElement icon={FaSearchIcon} delay={8.5} size="sm" position="bottom-[200px] right-[45%]" />
        <FloatingElement icon={FaWifi} delay={9.5} size="md" position="top-[400px] left-[10%]" />
        <FloatingElement icon={FaMapMarked} delay={10.5} size="sm" position="top-[550px] right-[15%]" />
        
        {/* Fill in the middle sections */}
        <FloatingElement icon={FaPaperPlane} delay={1.2} size="sm" position="top-[180px] left-[18%]" />
        <FloatingElement icon={FaMapPin} delay={2.2} size="md" position="top-[280px] right-[18%]" />
        <FloatingElement icon={FaTicketAlt} delay={3.2} size="sm" position="bottom-[380px] left-[48%]" />
        <FloatingElement icon={FaCompass} delay={4.2} size="lg" position="bottom-[480px] right-[48%]" />
        <FloatingElement icon={FaPlane} delay={5.2} size="sm" position="top-[380px] left-[38%]" />
        <FloatingElement icon={FaWalking} delay={6.2} size="md" position="top-[520px] right-[52%]" />
        <FloatingElement icon={FaGlobeAmericas} delay={7.2} size="sm" position="bottom-[520px] left-[42%]" />
        <FloatingElement icon={FaPassport} delay={8.2} size="md" position="bottom-[250px] right-[22%]" />
        <FloatingElement icon={FaUtensils} delay={9.2} size="sm" position="top-[420px] left-[22%]" />
        <FloatingElement icon={FaMountain} delay={10.2} size="lg" position="top-[580px] right-[32%]" />

        {/* Results Section */}
        {searchPerformed && (
          <div className="max-w-7xl mx-auto px-4 py-8 mb-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-medium">Filter by:</h2>
                    <button 
                      onClick={() => setFiltersVisible(!filtersVisible)}
                      className="text-gray-500 hover:text-black"
                    >
                      {filtersVisible ? <FaChevronUp /> : <FaChevronDown />}
                    </button>
                  </div>
                  
                  {filtersVisible && (
                    <>
                      {/* Tab Selection */}
                      <div className="mb-6">
                        <div className="flex space-x-2">
                          <button
                            className={`flex-1 px-4 py-2 rounded-md ${
                              activeTab === 'tours' 
                                ? 'bg-black text-white' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                            onClick={() => setActiveTab('tours')}
                          >
                            <TranslatedText text="Tours" as="span" />
                          </button>
                          <button
                            className={`flex-1 px-4 py-2 rounded-md ${
                              activeTab === 'adventures' 
                                ? 'bg-black text-white' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                            onClick={() => setActiveTab('adventures')}
                          >
                            <TranslatedText text="Adventures" as="span" />
                          </button>
                        </div>
                      </div>

                      {/* Dynamic Filters based on active tab */}
                      {activeTab === 'tours' ? (
                        <>
                          {/* Tour Type Filter */}
                          <div className="mb-6">
                            <h4 className="font-medium mb-2">Tour Type</h4>
                            <div className="space-y-2">
                              {['Cultural', 'City', 'Nature', 'Beach', 'Wildlife'].map((type) => (
                                <div key={type} className="flex items-center">
                                  <input
                                    type="checkbox"
                                    id={`type-${type}`}
                                    checked={tourTypes.includes(type)}
                                    onChange={() => handleTourTypeFilter(type)}
                                    className="mr-2 h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                                  />
                                  <label htmlFor={`type-${type}`} className="text-sm text-gray-700">
                                    <TranslatedText text={type} as="span" />
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          {/* Adventure Type Filter */}
                          <div className="mb-6">
                            <h4 className="font-medium mb-2">Adventure Type</h4>
                            <div className="space-y-2">
                              {['Water', 'Mountain', 'Land', 'Air'].map((type) => (
                                <div key={type} className="flex items-center">
                                  <input
                                    type="checkbox"
                                    id={`type-${type}`}
                                    checked={tourTypes.includes(type)}
                                    onChange={() => handleTourTypeFilter(type)}
                                    className="mr-2 h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                                  />
                                  <label htmlFor={`type-${type}`} className="text-sm text-gray-700">
                                    <TranslatedText text={type} as="span" />
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {/* Price Range */}
                      <div className="mb-6">
                        <h4 className="font-medium mb-2">Price Range (per person)</h4>
                        <div className="flex justify-between mb-2">
                          <span>{convertPrice(priceRange[0], 'INR')}</span>
                          <span>{convertPrice(priceRange[1], 'INR')}</span>
                        </div>
                        <RangeSlider 
                          min={0} 
                          max={100000} 
                          step={1000}
                          value={priceRange}
                          onInput={handlePriceRangeChange}
                          className="my-4"
                        />
                      </div>

                      {/* Difficulty Level */}
                      <div className="mb-6">
                        <h4 className="font-medium mb-2">Difficulty Level</h4>
                        {['easy', 'moderate', 'challenging', 'difficult'].map(level => (
                          <div key={level} className="flex items-center mb-2">
                            <input
                              type="checkbox"
                              id={`level-${level}`}
                              checked={difficultyLevels.includes(level)}
                              onChange={() => handleDifficultyFilter(level)}
                              className="mr-2"
                            />
                            <label htmlFor={`level-${level}`} className="capitalize">
                              {level}
                            </label>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
              
              {/* Tour Listings */}
              <div className="lg:col-span-3">
                {/* Sort Options */}
                <div className="flex justify-between items-center mb-6">
                  <p className="text-gray-600 text-base md:text-lg">
                    {activeTab === 'tours' 
                      ? `${filteredTours.length} tours found`
                      : `${filteredAdventures.length} adventures found`}
                    {location && ` for "${location}"`}
                  </p>
                  <div className="relative">
                    <select 
                      className="bg-white py-2 px-4 rounded-md shadow mr-2 text-sm appearance-none pr-8"
                      value={sortBy}
                      onChange={(e) => handleSort(e.target.value)}
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price_asc">Price: Low to High</option>
                      <option value="price_desc">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <FaSortAmountDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                </div>
                
                {/* Tour Cards */}
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="animate-spin w-12 h-12 border-4 border-black border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {activeTab === 'tours' ? (
                      filteredTours.map((tour) => (
                        <motion.div
                          key={tour.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-lg shadow-md overflow-hidden"
                        >
                          <div className="flex flex-col md:flex-row">
                            {/* Tour Image */}
                            <div className="md:w-2/5 h-64 md:h-auto relative">
                              <img src={tour.image} alt={tour.name} className="w-full h-full object-cover" />
                              {/* Tour Type Badge */}
                              <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center">
                                <span className="mr-1">{renderTourTypeIcon(tour.tourType)}</span>
                                <span className="capitalize">{tour.tourType}</span>
                              </div>
                              {/* Duration Badge */}
                              <div className="absolute bottom-3 left-3 bg-white/90 text-black text-xs px-2 py-1 rounded">
                                {tour.duration} {tour.durationUnit}
                              </div>
                            </div>
                            
                            {/* Tour Info */}
                            <div className="md:w-3/5 p-4 md:p-6 flex flex-col">
                              <div className="flex flex-col mb-4">
                                <div className="flex justify-between items-start">
                                  <h3 className="text-xl font-medium mb-1">{tour.name}</h3>
                                  <div className="flex items-center space-x-2">
                                    {renderDifficultyBadge(tour.difficulty)}
                                  </div>
                                </div>
                                <div className="flex items-center mb-2">
                                  {renderStars(tour.rating)}
                                  <span className="text-sm text-gray-500 ml-2">({tour.reviews} reviews)</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-2">
                                  <FaMapMarkerAlt className="inline mr-1 text-gray-400" />
                                  {tour.location}
                                </p>
                                <p className="text-sm mb-3">{tour.description}</p>
                              </div>
                              
                              {/* Highlights */}
                              <div className="mb-4">
                                <h4 className="text-sm font-medium mb-2">Highlights:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {tour.highlights?.map((highlight, index) => (
                                    <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                      {highlight}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              {/* Add advisor button below highlights */}
                              <div className="mb-4">
                                <button
                                  onClick={() => handleAdvisorClick({ ...tour, itemType: 'tour' })}
                                  className="flex items-center gap-2 text-black hover:text-gray-600 border border-black px-4 py-2 rounded-md hover:bg-gray-50 transition-colors w-full justify-center"
                                  style={{ backgroundColor: 'transparent' }}
                                >
                                  <FaUserTie className="text-black hover:text-gray-600" />
                                  <span className="font-medium">{selectedAdvisor ? 'Change Advisor' : 'Get Local Expert Advisor'}</span>
                                </button>
                              </div>
                              
                              {/* Bottom Section */}
                              <div className="mt-auto flex flex-col md:flex-row justify-between items-end">
                                <div className="mb-3 md:mb-0">
                                  <h4 className="text-sm font-medium mb-1">Includes:</h4>
                                  <div className="flex flex-wrap gap-1">
                                    {tour.includes?.slice(0, 3).map((item, index) => (
                                      <span key={index} className="text-xs text-gray-600">
                                        {item}{index < Math.min(tour.includes.length, 3) - 1 ? ', ' : ''}
                                      </span>
                                    ))}
                                    {tour.includes?.length > 3 && (
                                      <span className="text-xs text-gray-600">
                                        +{tour.includes.length - 3} more
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Group size: {tour.groupSize} people
                                  </p>
                                </div>
                                <div className="text-right">
                                  <div className="flex flex-col">
                                    <div className="flex items-end justify-end">
                                      <span className="text-2xl font-bold">
                                        {convertPrice(tour.price, tour.currency)}
                                      </span>
                                      <span className="text-xs text-gray-500 ml-1 mb-1">
                                        per person
                                      </span>
                                    </div>
                                    {selectedAdvisor && selectedAdvisor.location === tour.location && (
                                      <div className="flex items-end justify-end mt-1">
                                        <span className="text-sm text-gray-600">
                                          + {convertPrice(selectedAdvisor.fees, 'INR')} advisor fee
                                        </span>
                                      </div>
                                    )}
                                    {tour.spotsLeft && tour.spotsLeft < 8 && (
                                      <span className="text-xs text-red-500 font-semibold mb-2">
                                        Only {tour.spotsLeft} spots left!
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-4">
                                    <button
                                      onClick={() => handleTourClick(tour)}
                                      className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors w-full"
                                    >
                                      <TranslatedText text="Book Now" as="span" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      filteredAdventures.map((adventure) => (
                        <motion.div
                          key={adventure.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-lg shadow-md overflow-hidden"
                        >
                          <div className="flex flex-col md:flex-row">
                            {/* Adventure Image */}
                            <div className="md:w-2/5 h-64 md:h-auto relative">
                              <img src={adventure.image} alt={adventure.name} className="w-full h-full object-cover" />
                              {/* Adventure Type Badge */}
                              <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center">
                                <span className="mr-1">{renderTourTypeIcon(adventure.adventureType)}</span>
                                <span className="capitalize">{adventure.adventureType}</span>
                              </div>
                              {/* Duration Badge */}
                              <div className="absolute bottom-3 left-3 bg-white/90 text-black text-xs px-2 py-1 rounded">
                                {adventure.duration} {adventure.durationUnit}
                              </div>
                            </div>
                            
                            {/* Adventure Info */}
                            <div className="md:w-3/5 p-4 md:p-6 flex flex-col">
                              <div className="flex flex-col mb-4">
                                <div className="flex justify-between items-start">
                                  <h3 className="text-xl font-medium mb-1">{adventure.name}</h3>
                                  <div className="flex items-center space-x-2">
                                    {renderDifficultyBadge(adventure.difficulty)}
                                  </div>
                                </div>
                                <div className="flex items-center mb-2">
                                  {renderStars(adventure.rating)}
                                  <span className="text-sm text-gray-500 ml-2">({adventure.reviews} reviews)</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-2">
                                  <FaMapMarkerAlt className="inline mr-1 text-gray-400" />
                                  {adventure.location}
                                </p>
                                <p className="text-sm mb-3">{adventure.description}</p>
                              </div>
                              
                              {/* Highlights */}
                              <div className="mb-4">
                                <h4 className="text-sm font-medium mb-2">Highlights:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {adventure.highlights?.map((highlight, index) => (
                                    <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                      {highlight}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              {/* Add advisor button below highlights */}
                              <div className="mb-4">
                                <button
                                  onClick={() => handleAdvisorClick({ ...adventure, itemType: 'adventure' })}
                                  className="flex items-center gap-2 text-black hover:text-gray-600 border border-black px-4 py-2 rounded-md hover:bg-gray-50 transition-colors w-full justify-center"
                                  style={{ backgroundColor: 'transparent' }}
                                >
                                  <FaUserTie className="text-black hover:text-gray-600" />
                                  <span className="font-medium">{selectedAdvisor ? 'Change Advisor' : 'Get Local Expert Advisor'}</span>
                                </button>
                              </div>
                              
                              {/* Bottom Section */}
                              <div className="mt-auto flex flex-col md:flex-row justify-between items-end">
                                <div className="mb-3 md:mb-0">
                                  <h4 className="text-sm font-medium mb-1">Includes:</h4>
                                  <div className="flex flex-wrap gap-1">
                                    {adventure.includes?.slice(0, 3).map((item, index) => (
                                      <span key={index} className="text-xs text-gray-600">
                                        {item}{index < Math.min(adventure.includes.length, 3) - 1 ? ', ' : ''}
                                      </span>
                                    ))}
                                    {adventure.includes?.length > 3 && (
                                      <span className="text-xs text-gray-600">
                                        +{adventure.includes.length - 3} more
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Group size: {adventure.groupSize} people
                                  </p>
                                </div>
                                <div className="text-right">
                                  <div className="flex flex-col">
                                    <div className="flex items-end justify-end">
                                      <span className="text-2xl font-bold">
                                        {convertPrice(adventure.price, adventure.currency)}
                                      </span>
                                      <span className="text-xs text-gray-500 ml-1 mb-1">
                                        per person
                                      </span>
                                    </div>
                                    {selectedAdvisor && selectedAdvisor.location === adventure.location && (
                                      <div className="flex items-end justify-end mt-1">
                                        <span className="text-sm text-gray-600">
                                          + {convertPrice(selectedAdvisor.fees, 'INR')} advisor fee
                                        </span>
                                      </div>
                                    )}
                                    {adventure.spotsLeft && adventure.spotsLeft < 8 && (
                                      <span className="text-xs text-red-500 font-semibold mb-2">
                                        Only {adventure.spotsLeft} spots left!
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-4">
                                    <button
                                      onClick={() => handleAdventureClick(adventure)}
                                      className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors w-full"
                                    >
                                      <TranslatedText text="Book Now" as="span" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                )}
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

      {/* Add Advisor Modal */}
      {selectedItemForAdvisor && (
        <AdvisorModal
          isOpen={isAdvisorModalOpen}
          onClose={() => setIsAdvisorModalOpen(false)}
          location={selectedItemForAdvisor.location}
          activity={selectedItemForAdvisor.name}
          onSelectAdvisor={handleAdvisorSelect}
        />
      )}
    </div>
  );
};

export default Tours;