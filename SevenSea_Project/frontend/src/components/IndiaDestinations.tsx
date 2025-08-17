import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import TranslatedText from './TranslatedText';

const indiaPlaces = [
  {
    id: 'india-1',
    name: 'Taj Mahal',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800',
    location: 'Agra, Uttar Pradesh',
    desc: 'The iconic symbol of love and a UNESCO World Heritage Site.',
    price: 2999,
    baseCurrency: 'INR',
    duration: '3 days, 2 nights',
    guests: 2
  },
  {
    id: 'india-2',
    name: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800',
    location: 'Rajasthan',
    desc: 'The Pink City, famous for its palaces and vibrant culture.',
    price: 2499,
    baseCurrency: 'INR',
    duration: '4 days, 3 nights',
    guests: 2
  },
  {
    id: 'india-3',
    name: 'Goa Beaches',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800',
    location: 'Goa',
    desc: 'Golden beaches, nightlife, and Portuguese heritage.',
    price: 3999,
    baseCurrency: 'INR',
    duration: '5 days, 4 nights',
    guests: 2
  },
  {
    id: 'india-4',
    name: 'Varanasi',
    image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?q=80&w=800',
    location: 'Uttar Pradesh',
    desc: 'The spiritual capital of India on the banks of the Ganges.',
    price: 1999,
    baseCurrency: 'INR',
    duration: '3 days, 2 nights',
    guests: 2
  },
  {
    id: 'india-5',
    name: 'Kerala Backwaters',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800',
    location: 'Kerala',
    desc: 'Serene houseboat cruises and lush landscapes.',
    price: 3499,
    baseCurrency: 'INR',
    duration: '4 days, 3 nights',
    guests: 2
  },
  {
    id: 'india-6',
    name: 'Leh-Ladakh',
    image: 'https://www.dreamzyatra.com/leh-ladakh-tour-packages/images/leh-ladakh-tour-itinerary.jpg',
    location: 'Jammu & Kashmir',
    desc: 'Breathtaking Himalayan landscapes and adventure.',
    price: 4999,
    baseCurrency: 'INR',
    duration: '6 days, 5 nights',
    guests: 2
  }
];

interface IndiaDestinationsProps {
  onExplore: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
  onBookNow: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
}

const IndiaDestinations: React.FC<IndiaDestinationsProps> = ({ onExplore, onBookNow }) => {
  const { currency, rates } = useCurrency();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Convert INR price to selected currency
  const convertPrice = (price: number) => {
    if (!rates[currency.code]) return `${currency.symbol}${price.toLocaleString()}`;
    const rate = rates[currency.code] || 1;
    const converted = Math.round(price * rate);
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
        <TranslatedText text="Explore India" as="span" />
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        <TranslatedText text="Experience the diversity and beauty of India with our curated destinations." as="span" />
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
          {indiaPlaces.map((place, idx) => (
            <div
              key={idx}
              className="min-w-[320px] max-w-xs bg-white rounded-xl shadow-lg overflow-hidden flex-shrink-0 scroll-snap-align-start group hover:shadow-2xl transition-shadow duration-300 relative"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-light">
                  <TranslatedText text={place.name} as="span" />
                </h3>
                <p className="text-xs text-white/80 mb-1">
                  <TranslatedText text={place.location} as="span" />
                </p>
                <p className="text-sm text-white/80 mb-3 line-clamp-2">
                  <TranslatedText text={place.desc} as="span" />
                </p>
                <p className="text-lg font-light mb-3">
                  <TranslatedText text="Starting from" as="span" /> {convertPrice(place.price)}
                </p>
                <button 
                  className="w-full py-3 border border-white/50 text-white text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-colors mt-2 backdrop-blur-sm rounded-md"
                  onClick={() => onExplore(place, 'destination')}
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

export default IndiaDestinations;
