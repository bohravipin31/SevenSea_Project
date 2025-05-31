import React, { useRef } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import TranslatedText from './TranslatedText';

const featured = [
  {
    id: 'dest-1',
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800',
    price: 599,
    baseCurrency: 'EUR',
    description: 'Experience the majestic sunsets and whitewashed buildings',
    location: 'Santorini, Greece',
    duration: '5 days, 4 nights',
    guests: 2
  },
  {
    id: 'dest-2',
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800',
    price: 799,
    baseCurrency: 'EUR',
    description: 'Explore tropical beaches and vibrant cultural heritage',
    location: 'Bali, Indonesia',
    duration: '7 days, 6 nights',
    guests: 2
  },
  {
    id: 'dest-3',
    name: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800',
    price: 899,
    baseCurrency: 'EUR',
    description: 'Immerse yourself in futuristic cityscape and traditions',
    location: 'Tokyo, Japan',
    duration: '6 days, 5 nights',
    guests: 2
  },
  {
    id: 'dest-4',
    name: 'Machu Picchu, Peru',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800',
    price: 1299,
    baseCurrency: 'EUR',
    description: 'Discover the ancient Incan citadel in the Andes Mountains',
    location: 'Cusco, Peru',
    duration: '8 days, 7 nights',
    guests: 2
  },
  {
    id: 'dest-5',
    name: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800',
    price: 899,
    baseCurrency: 'EUR',
    description: 'Experience luxury and futuristic architecture in the desert',
    location: 'Dubai, UAE',
    duration: '5 days, 4 nights',
    guests: 2
  },
  {
    id: 'dest-6',
    name: 'Venice, Italy',
    image: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?q=80&w=800',
    price: 699,
    baseCurrency: 'EUR',
    description: 'Explore the romantic canals and historic architecture',
    location: 'Venice, Italy',
    duration: '4 days, 3 nights',
    guests: 2
  },
  {
    id: 'dest-7',
    name: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800',
    price: 849,
    baseCurrency: 'EUR',
    description: 'Visit ancient temples and traditional Japanese gardens',
    location: 'Kyoto, Japan',
    duration: '6 days, 5 nights',
    guests: 2
  },
  {
    id: 'dest-8',
    name: 'New York City, USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800',
    price: 999,
    baseCurrency: 'EUR',
    description: 'Explore the iconic skyline and vibrant neighborhoods',
    location: 'New York, USA',
    duration: '7 days, 6 nights',
    guests: 2
  }
];

interface FeaturedDestinationsProps {
  onExplore: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
  onBookNow: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
}

const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({ onExplore, onBookNow }) => {
  const { currency, rates } = useCurrency();
  const scrollRef = useRef<HTMLDivElement>(null);

  const convertPrice = (price: number, baseCurrency: string = 'EUR') => {
    if (!rates[currency.code] || !rates[baseCurrency]) return `${currency.symbol}${price.toLocaleString()}`;
    const conversionRate = rates[currency.code] / rates[baseCurrency];
    const converted = Math.round(price * conversionRate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const scroll = (dir: 'left' | 'right') => {
    const node = scrollRef.current;
    if (node) {
      const scrollAmount = 340;
      node.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 mb-20">
      <h2 className="text-3xl font-light mb-6 text-center">
        <TranslatedText text="Featured Destinations" as="span" />
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        <TranslatedText text="Discover our handpicked selection of breathtaking locations across the globe, offering unforgettable experiences" as="span" />
      </p>
      
      <div className="relative">
        <button
          className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white hover:bg-white shadow-md border border-gray-200 text-gray-700"
          aria-label="Scroll left"
          onClick={() => scroll('left')}
        >
          <FaChevronLeft size={18} />
        </button>

        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto pb-2 hide-scrollbar px-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {featured.map((destination, index) => (
            <div 
              key={index} 
              className="min-w-[320px] max-w-xs bg-white rounded-xl shadow-lg overflow-hidden flex-shrink-0 scroll-snap-align-start group hover:shadow-2xl transition-shadow duration-300 relative"
            >
              <div className="h-80 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-light">
                  <TranslatedText text={destination.name} as="span" />
                </h3>
                <p className="text-sm text-white/80 mb-3">
                  <TranslatedText text={destination.description} as="span" />
                </p>
                <p className="text-lg font-light mb-3">
                  <TranslatedText text="Starting from" as="span" /> {convertPrice(destination.price, destination.baseCurrency)}
                </p>
                <button 
                  className="w-full py-3 border border-white/50 text-white text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-colors backdrop-blur-sm rounded-md"
                  onClick={() => onExplore(destination, 'destination')}
                >
                  <TranslatedText text="Explore" as="span" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white hover:bg-white shadow-md border border-gray-200 text-gray-700"
          aria-label="Scroll right"
          onClick={() => scroll('right')}
        >
          <FaChevronRight size={18} />
        </button>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .scroll-snap-align-start { scroll-snap-align: start; }
      `}</style>
    </section>
  );
};

export default FeaturedDestinations;
