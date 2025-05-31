import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link, Outlet, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChartLine, FaBookmark, FaUser, FaSpinner } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

// Floating element animation component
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
      className={`absolute ${position} ${sizeClasses[size]} text-gray-200`}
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

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Set active tab based on URL path
    const path = location.pathname.split('/').pop();
    if (path === 'bookings' || path === 'profile') {
      setActiveTab(path);
    } else {
      setActiveTab('overview');
    }
  }, [location.pathname]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    navigate(`/dashboard/${tab === 'overview' ? '' : tab}`);
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Hero Background */}
      <div className="absolute inset-0 h-[50vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1568792752903-cebcdccef9ae?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative">
        {/* Gradient Transition */}
        <div 
          className="absolute top-[calc(50vh-100px)] inset-x-0 h-[100px]"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgb(249, 250, 251))'
          }}
        />

        {/* Dashboard Content */}
        <div className="relative max-w-7xl mx-auto px-4 pt-32">
          <div className="bg-white/95 shadow-2xl rounded-xl overflow-hidden backdrop-blur-xl mb-24">
            <div className="p-6">
              {/* Welcome Message */}
              <div className="mb-8">
                <h1 className="text-3xl font-light text-gray-900">
                  Welcome back, {user?.name}
                </h1>
                <p className="mt-2 text-gray-600">
                  Manage your travel bookings and account settings
                </p>
              </div>

              {/* Navigation Tabs */}
              <div className="flex mb-6">
                <NavLink
                  to="/dashboard"
                  end
                  className={({ isActive }) =>
                    `px-6 py-2 rounded-md mr-3 text-gray-900 ${
                      isActive ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'
                    }`
                  }
                >
                  Overview
                </NavLink>
                <NavLink
                  to="/dashboard/bookings"
                  className={({ isActive }) =>
                    `px-6 py-2 rounded-md mr-3 text-gray-900 ${
                      isActive ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'
                    }`
                  }
                >
                  Bookings
                </NavLink>
                <NavLink
                  to="/dashboard/profile"
                  className={({ isActive }) =>
                    `px-6 py-2 rounded-md text-gray-900 ${
                      isActive ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'
                    }`
                  }
                >
                  Profile
                </NavLink>
              </div>

              {/* Content Area */}
              <div className="bg-transparent min-h-[calc(100vh-500px)]">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout; 