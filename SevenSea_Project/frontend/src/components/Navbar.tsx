import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUserCircle, FaAngleDown, FaSignOutAlt, FaUser, FaCar, FaMotorcycle, FaUsers, FaBookmark, FaGlobe, FaUserPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import CurrencyModal from './CurrencyModal';
import { useCurrency } from '../context/CurrencyContext';
import LanguageModal from './LanguageModal';
import { useLanguage } from '../context/LanguageContext';

// Logo component
const Logo = ({ className = "" }: { className?: string }) => (
  <svg 
    className={className}
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M12 2L2 7L12 12L22 7L12 2Z" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M2 17L12 22L22 17" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M2 12L12 17L22 12" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [currencyModalOpen, setCurrencyModalOpen] = useState(false);
  const [rentalDropdownOpen, setRentalDropdownOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, isAdmin, logout } = useAuth();
  const { currency } = useCurrency();
  const { language } = useLanguage();
  
  // Check if we should force white navbar based on URL path
  const forceWhiteNavbar = location.pathname === '/checkout' || 
                          location.pathname === '/payment' ||
                          document.body.classList.contains('force-white-navbar');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  // Get text width for underline (simplified approximation)
  const getTextWidth = (text: string) => {
    return text.length * 10; // Approximate width based on text length
  };

  // Map nav items to their text and paths
  const navItems = [
    { text: 'Home', path: '/', id: 'home' },
    { text: 'Flights', path: '/flights', id: 'flights' },
    { text: 'Hotels', path: '/hotels', id: 'hotels' },
    { text: 'Tours', path: '/tours', id: 'tours' },
    { text: 'Rentals', path: '#', id: 'rentals', hasDropdown: true, dropdownItems: [
      { text: 'Cars', path: '/cars', id: 'cars', icon: FaCar },
      { text: 'Bikes', path: '/bikes', id: 'bikes', icon: FaMotorcycle }
    ]}
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || forceWhiteNavbar
          ? 'bg-white shadow-md py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center w-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <Logo className={`w-6 h-6 ${scrolled || forceWhiteNavbar ? 'text-black' : 'text-white'}`} />
            <Link 
              to="/" 
              className={`text-2xl font-light tracking-wider transition-colors duration-300 ${
                scrolled || forceWhiteNavbar ? 'text-black hover:text-black' : 'text-white hover:text-white'
              }`}
              style={{ textDecoration: 'none' }}
            >
              SevenSea
            </Link>
          </div>

          {/* Centered Navigation Links */}
          <div className="hidden md:flex justify-center space-x-10 items-center">
            {navItems.map((item, index) => (
              <div key={item.id} className="relative flex flex-col items-center">
                {item.hasDropdown ? (
                  <>
                    <button 
                      className={`text-sm uppercase tracking-wide ${
                        scrolled || forceWhiteNavbar ? 'text-gray-800 hover:text-black' : 'text-white/80 hover:text-white'
                      } transition-colors py-1 flex items-center bg-transparent border-none focus:outline-none`}
                      onMouseEnter={() => {
                        setHoveredLink(item.id);
                        setRentalDropdownOpen(true);
                      }}
                      onMouseLeave={() => {
                        setHoveredLink(null);
                        setTimeout(() => {
                          if (!document.querySelector('.rental-dropdown:hover')) {
                            setRentalDropdownOpen(false);
                          }
                        }, 100);
                      }}
                      style={{ textDecoration: 'none' }}
                    >
                      {item.text}
                      <FaAngleDown className="ml-1 text-xs" />
                    </button>
                    
                    {/* Custom underline for dropdown item */}
                    <div 
                      className={`absolute bottom-[-5px] h-[3px] transition-all duration-300 ease-in-out rounded-full ${
                        scrolled || forceWhiteNavbar ? 'bg-black' : 'bg-white'
                      } ${
                        hoveredLink === item.id || 
                        isActive('/cars') || 
                        isActive('/bikes') ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                      style={{ 
                        width: hoveredLink === item.id || 
                        isActive('/cars') || 
                        isActive('/bikes') ? getTextWidth(item.text) : 0 
                      }}
                    />
                    
                    {/* Dropdown for Rentals */}
                    {rentalDropdownOpen && (
                      <div 
                        className="rental-dropdown absolute left-1/2 transform -translate-x-1/2 mt-8 w-48 bg-white/40 rounded-md shadow-lg py-1 z-50"
                        onMouseEnter={() => {
                          setRentalDropdownOpen(true);
                          setHoveredLink(item.id);
                        }}
                        onMouseLeave={() => {
                          setRentalDropdownOpen(false);
                          setHoveredLink(null);
                        }}
                      >
                        {item.dropdownItems?.map((dropdownItem) => (
                          <Link 
                            key={dropdownItem.id}
                            to={dropdownItem.path} 
                            className="flex items-center px-4 py-2 text-sm text-white hover:bg-white/50 w-full text-left"
                            onClick={() => setRentalDropdownOpen(false)}
                          >
                            <dropdownItem.icon className="mr-2 text-gray-700" />
                            {dropdownItem.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                <Link 
                  to={item.path} 
                  className={`text-sm uppercase tracking-wide ${
                    scrolled || forceWhiteNavbar ? 'text-gray-800 hover:text-black' : 'text-white/80 hover:text-white'
                  } transition-colors py-1`}
                  onMouseEnter={() => setHoveredLink(item.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{ textDecoration: 'none' }}
                >
                  {item.text}
                </Link>
                )}
                {/* Custom underline for regular nav items */}
                {!item.hasDropdown && (
                <div 
                  className={`absolute bottom-[-5px] h-[3px] transition-all duration-300 ease-in-out rounded-full ${
                    scrolled || forceWhiteNavbar ? 'bg-black' : 'bg-white'
                  } ${hoveredLink === item.id || isActive(item.path) ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
                  style={{ width: hoveredLink === item.id || isActive(item.path) ? getTextWidth(item.text) : 0 }}
                />
                )}
              </div>
            ))}
          </div>

          {/* User Info/Sign In/Sign Up + Currency Selector (absolute right) */}
          <div className="hidden md:flex items-center justify-self-end ml-auto space-x-5">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={toggleProfileDropdown}
                  className={`flex items-center space-x-2 px-3 py-1 h-[38px] rounded-md border transition-colors duration-200 ${
                    scrolled || forceWhiteNavbar
                      ? 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200' 
                      : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
                  }`}
                  style={{ minWidth: 120 }}
                >
                  <FaUserCircle className="text-lg" />
                  <span className="font-semibold">{user.name.split(' ')[0]}</span>
                  <FaAngleDown className={`transition-transform duration-300 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {/* Dropdown menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white/40 rounded-md shadow-lg py-1 z-50">
                    {isAdmin ? (
                      <>
                        <Link 
                          to="/admin" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-white/50 w-full text-left"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <FaUser className="mr-2 text-gray-500" />
                          Admin Dashboard
                        </Link>
                        <Link 
                          to="/admin/users" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <FaUsers className="mr-2 text-gray-500" />
                          Manage Users
                        </Link>
                        <Link 
                          to="/admin/bookings" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <FaBookmark className="mr-2 text-gray-500" />
                          Manage Bookings
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link 
                          to="/dashboard" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-white/50 w-full text-left"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <FaUser className="mr-2 text-gray-500" />
                          My Profile
                        </Link>
                        <Link 
                          to="/dashboard/bookings" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <FaBookmark className="mr-2 text-gray-500" />
                          My Bookings
                        </Link>
                      </>
                    )}
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="flex bg-white/40 items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <FaSignOutAlt className="mr-2 text-gray-500" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={`flex items-center px-3 py-1 h-[38px] rounded-md border transition-colors duration-200 ${
                    scrolled || forceWhiteNavbar
                      ? 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200' 
                      : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
                  }`}
                >
                  <FaUserCircle className="text-lg" />
                  <FaAngleDown className={`ml-1 text-xs transition-transform duration-300 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {/* User dropdown menu */}
                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-48 bg-white/40 rounded-md shadow-lg py-1 z-50"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <Link 
                      to="/login" 
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-white/50 w-full text-left"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <FaUser className="mr-2 text-gray-500" />
                      Sign In
                    </Link>
                    <Link 
                      to="/register" 
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-white/50 w-full text-left"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <FaUserPlus className="mr-2 text-gray-500" />
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            )}
            {/* Currency Selector */}
            <button
              className={`flex items-center justify-between px-3 py-1 h-[38px] rounded-md border transition-colors duration-200 ${
                scrolled || forceWhiteNavbar ? 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200' : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
              }`}
              onClick={() => setCurrencyModalOpen(true)}
              aria-label="Select currency"
              style={{ minWidth: 90 }}
            >
              <div className="flex items-center">
                <span className="font-semibold mr-1">{currency.code}</span>
                <span className="text-lg">{currency.symbol}</span>
              </div>
              <FaAngleDown className="ml-2 text-xs" />
            </button>
            {/* Language Selector */}
            <button
              className={`flex items-center justify-center w-[38px] h-[38px] rounded-md border transition-colors duration-200 ${
                scrolled || forceWhiteNavbar ? 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200' : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
              }`}
              onClick={() => setLanguageModalOpen(true)}
              aria-label="Select language"
            >
              <FaGlobe className="text-lg" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && !user && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link 
              to="/"
              className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                isActive('/') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/flights"
              className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                isActive('/flights') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Flights
            </Link>
            <Link 
              to="/hotels"
              className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                isActive('/hotels') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Hotels
            </Link>
            <Link 
              to="/tours"
              className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                isActive('/tours') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Tours
            </Link>
            
            {/* Rentals dropdown in mobile menu */}
            <div className="px-3 py-2">
              <div className="flex items-center justify-between text-base font-medium text-gray-800">
                <span>Rentals</span>
                <button
                  onClick={() => setRentalDropdownOpen(!rentalDropdownOpen)}
                  className="focus:outline-none"
                >
                  <FaAngleDown className={`transition-transform duration-300 ${rentalDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              {rentalDropdownOpen && (
                <div className="ml-4 mt-2 space-y-1">
                  <Link 
                    to="/cars"
                    className={`flex items-center px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                      isActive('/cars') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaCar className="mr-2 text-gray-500" />
                    Cars
                  </Link>
                  <Link 
                    to="/bikes"
                    className={`flex items-center px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                      isActive('/bikes') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaMotorcycle className="mr-2 text-gray-500" />
                    Bikes
                  </Link>
                </div>
              )}
            </div>
            
                <Link 
                  to="/login"
                  className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium ${
                    isActive('/login') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  to="/register"
                  className={`block px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium border-t border-gray-200 mt-2 pt-3 ${
                    isActive('/register') ? 'text-black border-l-4 border-black pl-2' : 'text-gray-800'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  Sign Up
                </Link>
          </div>
        </div>
      )}

      {/* Mobile profile dropdown */}
      {profileDropdownOpen && user && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <div className="px-3 py-2 border-b border-gray-200">
              <p className="text-sm text-gray-500">Signed in as</p>
              <p className="font-medium text-black">{user.name}</p>
            </div>
            <Link 
              to="/dashboard"
              className="flex items-center px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium text-gray-800"
              onClick={() => setProfileDropdownOpen(false)}
            >
              <FaUser className="mr-2 text-gray-500" />
              My Profile
            </Link>
            <Link 
              to="/dashboard/bookings"
              className="flex items-center px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium text-gray-800"
              onClick={() => setProfileDropdownOpen(false)}
            >
              <FaBookmark className="mr-2 text-gray-500" />
              My Bookings
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md text-base font-medium text-gray-800 border-t border-gray-200 mt-2 pt-3"
            >
              <FaSignOutAlt className="mr-2 text-gray-500" />
              Sign Out
            </button>
          </div>
        </div>
      )}
      {/* Currency Modal */}
      <CurrencyModal isOpen={currencyModalOpen} onClose={() => setCurrencyModalOpen(false)} />
      {/* Language Modal */}
      <LanguageModal isOpen={languageModalOpen} onClose={() => setLanguageModalOpen(false)} />
    </nav>
  );
};

export default Navbar;