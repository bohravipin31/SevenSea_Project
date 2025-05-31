import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal } from 'react-icons/fa';
import { SiPaytm, SiGooglepay } from 'react-icons/si';
import { useCurrency } from '../context/CurrencyContext';

const Footer = () => {
  const { currency } = useCurrency();
  
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <Link to="/" className="text-2xl font-light mb-4 block text-white">
              SevenSea
            </Link>
            <p className="text-gray-400 mb-6">
              Discover the world with SevenSea - your trusted partner for flights, hotels, and unforgettable experiences around the globe.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium mb-4 uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/flights" className="text-gray-400 hover:text-white transition-colors">Flights</Link></li>
              <li><Link to="/hotels" className="text-gray-400 hover:text-white transition-colors">Hotels</Link></li>
              <li><Link to="/tours" className="text-gray-400 hover:text-white transition-colors">Tour Packages</Link></li>
              <li><Link to="/profile" className="text-gray-400 hover:text-white transition-colors">My Account</Link></li>
              <li><Link to="/bookings" className="text-gray-400 hover:text-white transition-colors">My Bookings</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h3 className="text-lg font-medium mb-4 uppercase tracking-wider text-white">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/faqs" className="text-gray-400 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/cancellation-policy" className="text-gray-400 hover:text-white transition-colors">Cancellation Policy</Link></li>
              <li><Link to="/about-us" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-medium mb-4 uppercase tracking-wider text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-gray-400 mt-1 mr-3" />
                <span className="text-gray-400">123 Travel Street, Destination City, 10001</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-gray-400 mr-3" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-gray-400 mr-3" />
                <span className="text-gray-400">info@sevensea.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Payment Methods */}
        <div className="border-t border-gray-800 pt-8 pb-6">
          <div className="flex flex-col md:flex-row justify-center items-center">
            <div>
              <h4 className="text-sm font-medium mb-4 text-white text-center">We Accept:</h4>
              <div className="flex space-x-6">
                <FaCcVisa size={36} className="text-gray-300 hover:text-white transition-colors" />
                <FaCcMastercard size={36} className="text-gray-300 hover:text-white transition-colors" />
                <FaCcAmex size={36} className="text-gray-300 hover:text-white transition-colors" />
                <FaCcPaypal size={36} className="text-gray-300 hover:text-white transition-colors" />
                {currency.code === 'INR' && (
                  <>
                    <SiGooglepay size={36} className="text-gray-300 hover:text-white transition-colors" />
                    <SiPaytm size={36} className="text-gray-300 hover:text-white transition-colors" />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          <p>© {year} SevenSea Travel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 