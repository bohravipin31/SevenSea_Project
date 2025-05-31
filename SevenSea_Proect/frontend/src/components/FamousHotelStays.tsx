import React, { useRef } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import TranslatedText from './TranslatedText';

const hotels = [
  {
    id: 'hotel-1',
    name: 'The Taj Mahal Palace',
    image: 'https://www.wildfrontierstravel.com/upload/mirror/dhruv-wildfrontierstravel-com/ecfe7073_Image4.jpg',
    location: 'Mumbai, Maharashtra',
    price: 8999,
    baseCurrency: 'INR',
    desc: 'Iconic luxury hotel overlooking the Gateway of India.',
    offer: '5% OFF',
    rating: 4.8,
    guests: 2,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Room Service']
  },
  {
    id: 'hotel-2',
    name: 'Oberoi Udaivilas',
    image: 'https://media-cdn.tripadvisor.com/media/photo-s/2c/09/dc/21/premier-rooms-with-semi.jpg',
    location: 'Udaipur, Rajasthan',
    price: 12999,
    baseCurrency: 'INR',
    desc: 'Lakefront palace hotel with grand architecture and gardens.',
    offer: '',
    rating: 4.9,
    guests: 2,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Room Service']
  },
  {
    id: 'hotel-3',
    name: 'Hyatt Regency Lucknow Gomti Nagar',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/532533866.jpg?k=f0c4b108b6bac247951cf4ae7e942071cec29aca2feadc63d510b16750a9a298&o=',
    location: 'Lucknow, Uttar Pradesh',
    price: 9999,
    baseCurrency: 'INR',
    desc: 'Contemporary luxury hotel with stunning views and modern amenities.',
    offer: '10% OFF',
    rating: 4.6,
    guests: 2,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Room Service']
  },
  {
    id: 'hotel-4',
    name: 'ITC Grand Chola',
    image: 'https://www.itchotels.com/content/dam/itchotels/in/umbrella/itc/hotels/itcgrandchola-chennai/images/overview/headmast-desktop/pool-long-dusk.png',
    location: 'Chennai, Tamil Nadu',
    price: 7999,
    baseCurrency: 'INR',
    desc: 'Majestic hotel blending tradition with grandeur.',
    offer: '5% OFF',
    rating: 4.7,
    guests: 2,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Room Service']
  },
  {
    id: 'hotel-5',
    name: 'Wildflower Hall',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/dd/51/cc/wildflower-hall-shimla.jpg?w=900&h=500&s=1',
    location: 'Shimla, Himachal Pradesh',
    price: 7499,
    baseCurrency: 'INR',
    desc: 'Luxury mountain resort with panoramic Himalayan views.',
    offer: '',
    rating: 4.8,
    guests: 2,
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Room Service']
  }
];

interface FamousHotelStaysProps {
  onExplore: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
  onBookNow: (item: any, type: 'hotel' | 'destination' | 'tour' | 'car' | 'bike' | 'flight') => void;
}

const FamousHotelStays: React.FC<FamousHotelStaysProps> = ({ onExplore, onBookNow }) => {
  const { currency, rates } = useCurrency();
  const scrollRef = useRef<HTMLDivElement>(null);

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
        <TranslatedText text="Famous Hotel Stays in India" as="span" />
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        <TranslatedText text="Stay at India's most iconic and luxurious hotels, handpicked for you." as="span" />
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
          className="flex space-x-6 overflow-x-auto hide-scrollbar px-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {hotels.map((hotel, idx) => (
            <div
              key={idx}
              className="min-w-[320px] max-w-xs bg-white rounded-xl shadow-lg overflow-hidden flex-shrink-0 scroll-snap-align-start group hover:shadow-2xl transition-shadow duration-300 relative"
            >
              <div className="h-80 overflow-hidden relative">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {hotel.offer && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                    {hotel.offer}
                  </span>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-light">
                  <TranslatedText text={hotel.name} as="span" />
                </h3>
                <p className="text-xs text-white/80 mb-1">
                  <TranslatedText text={hotel.location} as="span" />
                </p>
                <p className="text-sm text-white/80 mb-3 line-clamp-2">
                  <TranslatedText text={hotel.desc} as="span" />
                </p>
                <p className="text-lg font-light mb-3">
                  <TranslatedText text="Starting from" as="span" /> {convertPrice(hotel.price)}
                </p>
                <button 
                  className="w-full py-3 border border-white/50 text-white text-sm uppercase tracking-wide hover:bg-white hover:text-black transition-colors mt-2 backdrop-blur-sm rounded-md"
                  onClick={() => onBookNow(hotel, 'hotel')}
                >
                  <TranslatedText text="Book Now" as="span" />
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

export default FamousHotelStays;
