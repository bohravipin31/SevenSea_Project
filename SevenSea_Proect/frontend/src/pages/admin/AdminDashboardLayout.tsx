import { useState, useEffect } from 'react';
import { useNavigate, useLocation, NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaChartLine, 
  FaUsers, 
  FaBookmark, 
  FaCar, 
  FaMotorcycle,
  FaCog,
  FaSpinner 
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import React from 'react';

// Create a context for the modal
export const ModalContext = React.createContext<{
  showModal: boolean;
  modalContent: React.ReactNode | null;
  setModalContent: (content: React.ReactNode | null) => void;
}>({
  showModal: false,
  modalContent: null,
  setModalContent: () => {},
});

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

const AdminDashboardLayout = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);

  useEffect(() => {
    // Redirect if not admin
    if (!isAdmin) {
      navigate('/login');
    }

    // Set active tab based on URL path
    const path = location.pathname.split('/').pop();
    if (path) {
      setActiveTab(path);
    } else {
      setActiveTab('overview');
    }
  }, [location.pathname, isAdmin, navigate]);

  if (!isAdmin) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <FaSpinner className="animate-spin text-4xl text-gray-400" />
      </div>
    );
  }

  return (
    <ModalContext.Provider value={{ 
      showModal: !!modalContent, 
      modalContent, 
      setModalContent 
    }}>
      <div className="relative min-h-screen bg-gray-50">
        {/* Hero Background */}
        <div className="absolute inset-0 h-[50vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-transparent" />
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
                    Admin Dashboard
                  </h1>
                  <p className="mt-2 text-gray-600">
                    Manage users, bookings, and system settings
                  </p>
                </div>

                {/* Navigation Tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <NavLink
                    to="/admin"
                    end
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaChartLine className="mr-2" />
                    Overview
                  </NavLink>
                  <NavLink
                    to="/admin/users"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaUsers className="mr-2" />
                    Users
                  </NavLink>
                  <NavLink
                    to="/admin/bookings"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaBookmark className="mr-2" />
                    Bookings
                  </NavLink>
                  <NavLink
                    to="/admin/vehicles/cars"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaCar className="mr-2" />
                    Cars
                  </NavLink>
                  <NavLink
                    to="/admin/vehicles/bikes"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaMotorcycle className="mr-2" />
                    Bikes
                  </NavLink>
                  <NavLink
                    to="/admin/settings"
                    className={({ isActive }) =>
                      `flex items-center px-6 py-2 rounded-md ${
                        isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`
                    }
                  >
                    <FaCog className="mr-2" />
                    Settings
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

        {/* Floating Elements */}
        <FloatingElement icon={FaChartLine} delay={0} size="lg" position="top-32 left-10" />
        <FloatingElement icon={FaUsers} delay={1} size="md" position="top-40 right-20" />
        <FloatingElement icon={FaBookmark} delay={2} size="lg" position="bottom-20 left-20" />
        <FloatingElement icon={FaCog} delay={3} size="sm" position="bottom-32 right-10" />

        {/* Global Modal */}
        {modalContent && (
          <div className="fixed inset-0 z-[9999] overflow-y-auto bg-black/80 backdrop-blur-sm modal-overlay"
            onClick={(e) => {
              if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
                setModalContent(null);
              }
            }}
          >
            <div className="flex items-start justify-center min-h-screen pt-16 px-4 pb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-6"
                onClick={(e) => e.stopPropagation()}
              >
                {modalContent}
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </ModalContext.Provider>
  );
};

export default AdminDashboardLayout; 