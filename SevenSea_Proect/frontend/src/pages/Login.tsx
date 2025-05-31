import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { authConfig } from '../config/auth';
import { 
  FaArrowRight, 
  FaEnvelope, 
  FaLock, 
  FaShip,
  FaCompass,
  FaAnchor,
  FaWater,
  FaGoogle
} from 'react-icons/fa';
import axios from 'axios';
import TranslatedText from '../components/TranslatedText';

// Animated wave component
const WaveAnimation = () => (
  <div className="absolute left-0 w-full overflow-hidden z-0 h-40 bottom-0">
    <svg
      className="absolute bottom-0 w-full"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
    >
      <path
        fill="#ffffff"
        fillOpacity="0.3"
        d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      >
        <animate
          attributeName="d"
          dur="10s"
          repeatCount="indefinite"
          values="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                 M0,288L48,256C96,224,192,160,288,144C384,128,480,160,576,186.7C672,213,768,235,864,234.7C960,235,1056,213,1152,192C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                 M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,224C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </path>
    </svg>

    <svg
      className="absolute bottom-0 w-full"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
    >
      <path
        fill="#ffffff"
        fillOpacity="0.5"
        d="M0,192L48,208C96,224,192,256,288,245.3C384,235,480,181,576,181.3C672,181,768,235,864,234.7C960,235,1056,181,1152,176C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      >
        <animate
          attributeName="d"
          dur="15s"
          repeatCount="indefinite"
          values="M0,192L48,208C96,224,192,256,288,245.3C384,235,480,181,576,181.3C672,181,768,235,864,234.7C960,235,1056,181,1152,176C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                 M0,224L48,224C96,224,192,224,288,202.7C384,181,480,139,576,149.3C672,160,768,224,864,213.3C960,203,1056,117,1152,90.7C1248,64,1344,96,1392,112L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                 M0,192L48,208C96,224,192,256,288,245.3C384,235,480,181,576,181.3C672,181,768,235,864,234.7C960,235,1056,181,1152,176C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </path>
    </svg>
  </div>
);

// Floating elements animation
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
      className={`absolute ${position} ${sizeClasses[size]} text-white/20`}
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

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentImage, setCurrentImage] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { login, googleAuth, adminLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Background images for slideshow - using local images + some additional ones
  const backgroundImages = [
    '/1.avif',
    '/2.avif',
    '/3.avif',
    'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2000', // Ocean waves
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000', // Beach sunset
    'https://images.unsplash.com/photo-1518659526054-190340b32735?q=80&w=2000'  // Yacht on ocean
  ];
  
  // Check if we have a redirect path
  const from = location.state?.from?.pathname || '/';

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Image slideshow effect with automatic transitions
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length);
    }, 8000);
    
    // Trigger animations on mount
    const timer = setTimeout(() => {
      document.getElementById('login-content')?.classList.add('opacity-100', 'translate-y-0');
      document.getElementById('login-content')?.classList.remove('opacity-0', 'translate-y-8');
    }, 300);
    
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isAdmin) {
        await adminLogin(email, password);
        navigate('/admin/dashboard');
      } else {
        await login(email, password);
        navigate('/');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || 
                         (isAdmin ? 'Invalid admin credentials' : 'Invalid email or password');
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialAuth = async (provider: 'google') => {
    if (isAdmin) return; // Prevent Google auth for admin

    try {
      if (provider === 'google') {
        const client = window.google?.accounts.oauth2.initTokenClient({
          client_id: authConfig.google.clientId,
          scope: 'email profile',
          callback: async (response: any) => {
            if (response.access_token) {
              await googleAuth(response.access_token);
              localStorage.setItem('isAdmin', 'false');
              navigate('/', { replace: true }); // Redirect to homepage
            }
          },
        });
        if (client) {
          client.requestAccessToken();
        } else {
          toast.error('Google authentication failed to initialize');
        }
      }
    } catch (error) {
      console.error(`${provider} authentication error:`, error);
      toast.error(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login failed`);
    }
  };

  return (
    <>
      {/* Hero Section with Background Slideshow */}
      <div className="relative h-screen overflow-hidden">
      {/* Background images with slideshow */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-2000"
          style={{
            backgroundImage: `url("${image}")`,
            opacity: currentImage === index ? 1 : 0,
              transform: currentImage === index ? `translateY(${offset * 0.5}px)` : 'translateY(0)',
            height: '120%',
            top: '-10%',
              transition: 'opacity 2s ease-in-out'
          }}
        />
      ))}
      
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
      
      {/* Floating icons for decoration */}
      <FloatingElement icon={FaShip} delay={1} position="top-24 left-[10%]" />
      <FloatingElement icon={FaCompass} delay={2} size="lg" position="top-40 right-[15%]" />
      <FloatingElement icon={FaAnchor} delay={3} size="sm" position="bottom-32 left-[20%]" />
      <FloatingElement icon={FaWater} delay={1.5} size="md" position="bottom-40 right-[25%]" />
      
      {/* Wave animations */}
      <WaveAnimation />
        
        {/* Slide indicators */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                currentImage === index ? 'w-8 bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      
      {/* Main content - centered vertically and horizontally */}
        <div className="relative z-20 h-full flex flex-col justify-center items-center px-4 text-center">
        <motion.div 
          id="login-content"
          className="backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden w-full max-w-6xl transition-all duration-500 opacity-0 translate-y-8 border border-white/10 my-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row h-full">
            {/* Left section with brand messaging */}
            <div className="w-full md:w-5/12 bg-black/30 backdrop-blur-md p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute w-64 h-64 rounded-full bg-white/5 -top-20 -left-20" />
              <div className="absolute w-48 h-48 rounded-full bg-white/5 bottom-10 right-10" />
              
              <div className="z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mb-6"
                >
                  <div className="flex items-center text-white">
                    <FaShip className="text-2xl" />
                    <span className="ml-2 text-xl font-light">SevenSea</span>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <h1 className="text-3xl md:text-4xl font-light text-white mb-4">
                    <TranslatedText text="Welcome Back" as="span" />
                  </h1>
                  <p className="text-white/90 mb-6 font-medium">
                    <TranslatedText text="Sign in to continue your journey and explore extraordinary destinations worldwide." as="span" />
                  </p>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="z-10"
              >
                <div className="border-t border-white/20 pt-6 mt-auto">
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                      01
                    </div>
                    <div className="ml-4">
                      <h3 className="text-white text-lg font-semibold">
                        <TranslatedText text="Exclusive Deals" as="span" />
                      </h3>
                      <p className="text-white/90 text-sm font-medium">
                        <TranslatedText text="Access members-only prices & offers" as="span" />
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                      02
                    </div>
                    <div className="ml-4">
                      <h3 className="text-white text-lg font-semibold">
                        <TranslatedText text="Travel Smarter" as="span" />
                      </h3>
                      <p className="text-white/90 text-sm font-medium">
                        <TranslatedText text="Enjoy a seamless booking experience" as="span" />
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Right section with form */}
            <div className="w-full md:w-7/12 p-8 md:p-10 bg-white overflow-y-auto">
              <div className="w-full mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-left"
                >
                  <h2 className="text-2xl font-light text-gray-900 mb-1">
                    <TranslatedText text="Sign in" as="span" />
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">
                    <TranslatedText text="Enter your credentials to access your account" as="span" />
                  </p>
                </motion.div>
                
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-6 bg-red-50 text-red-700 px-4 py-3 rounded-md text-sm"
                  >
                    {error}
                  </motion.div>
                )}
                
                <form 
                  ref={formRef}
                  onSubmit={handleLogin}
                  className="space-y-5"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                        <FaEnvelope />
                      </div>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/50 focus:border-transparent transition-all duration-200"
                        placeholder="Email address"
                        disabled={isLoading}
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                        <FaLock />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/50 focus:border-transparent transition-all duration-200"
                        placeholder="Password"
                        disabled={isLoading}
                      />
                    </div>
                  </motion.div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <input
                          id="admin-login"
                          name="admin-login"
                          type="checkbox"
                          checked={isAdmin}
                          onChange={(e) => {
                            setIsAdmin(e.target.checked);
                            setError('');
                          }}
                          className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                          disabled={isLoading}
                        />
                        <label htmlFor="admin-login" className="ml-2 block text-sm text-gray-700">
                          <TranslatedText text="Login as Admin" as="span" />
                        </label>
                      </div>
                      {!isAdmin && (
                        <div className="flex items-center">
                          <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                            disabled={isLoading}
                          />
                          <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                            <TranslatedText text="Remember me" as="span" />
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="pt-2"
                  >
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`group relative w-full flex justify-center py-3 px-4 rounded-lg text-white font-medium 
                                ${isLoading ? 'bg-gray-400' : 'bg-black hover:bg-gray-800'} 
                                transition-all duration-200 overflow-hidden`}
                    >
                      <span className="absolute right-0 inset-y-0 flex items-center pr-3 group-hover:translate-x-2 transition-transform duration-200">
                        <FaArrowRight className={`h-5 w-5 ${isLoading ? 'opacity-0' : 'opacity-100'}`} />
                      </span>
                      
                      {isLoading ? (
                        <div className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <TranslatedText text="Signing in..." as="span" />
                        </div>
                      ) : 
                        <TranslatedText text="Sign in" as="span" />
                      }
                    </button>
                  </motion.div>
                </form>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-8">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="text-center md:text-left mb-6 md:mb-0 md:mr-8"
                  >
                    <p className="text-sm text-gray-600">
                      <TranslatedText text="Don't have an account?" as="span" />{' '}
                      <Link to="/register" className="font-medium text-gray-800 hover:text-black transition-colors duration-200">
                        <TranslatedText text="Create account" as="span" />
                      </Link>
                    </p>
                  </motion.div>
                  
                  {!isAdmin && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                      className="flex items-center justify-center md:justify-end space-x-3"
                    >
                      <span className="text-sm text-gray-500">
                        <TranslatedText text="Sign in with:" as="span" />
                      </span>
                      <button 
                        onClick={() => handleSocialAuth('google')}
                        disabled={isLoading || isAdmin}
                        className="p-2 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 flex items-center justify-center disabled:opacity-50"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24">
                          <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                          />
                          <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                          />
                          <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            fill="#FBBC05"
                          />
                          <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                          />
                        </svg>
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </div>
      
      {/* Add keyframes for shake animation */}
      <style>
        {`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
          }
          .animate-shake {
            animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
          }
          
          .duration-2000 {
            transition-duration: 2000ms;
          }
        `}
      </style>
    </>
  );
};

export default Login;