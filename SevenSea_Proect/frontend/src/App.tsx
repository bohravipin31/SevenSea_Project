import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Flights from './pages/Flights';
import Hotels from './pages/Hotels';
import Tours from './pages/Tours';
import Cars from './pages/Cars';
import Bikes from './pages/Bikes';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import BookingConfirmation from './pages/BookingConfirmation';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import Bookings from './pages/dashboard/Bookings';
import Profile from './pages/dashboard/Profile';
import AdminDashboardLayout from './pages/admin/AdminDashboardLayout';
import AdminOverview from './pages/admin/Overview';
import AdminUsers from './pages/admin/Users';
import AdminBookings from './pages/admin/Bookings';
import AdminCars from './pages/admin/vehicles/Cars';
import AdminBikes from './pages/admin/vehicles/Bikes';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import { CurrencyProvider } from './context/CurrencyContext';
import { Chatbot } from './components/Chatbot';
import Settings from './pages/admin/Settings';
import FAQs from './pages/footerpages/FAQs';
import TermsOfService from './pages/footerpages/TermsOfService';
import PrivacyPolicy from './pages/footerpages/PrivacyPolicy';
import AboutUs from './pages/footerpages/AboutUs';
import CancellationPolicy from './pages/footerpages/CancellationPolicy';
import { LanguageProvider } from './context/LanguageContext';

// Auth callback handler component
const AuthCallback = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('token');
    if (token) {
      localStorage.setItem('token', token);
      window.location.href = '/';
    } else {
      navigate('/login');
    }
  }, [navigate]);

  return null;
};

// Footer wrapper component to conditionally render the footer
const FooterWrapper = () => {
  const location = useLocation();
  const hideFooterPaths = ['/login', '/register'];
  
  if (hideFooterPaths.includes(location.pathname)) {
    return null;
  }
  
  return <Footer />;
};

// Chatbot wrapper component to conditionally render the chatbot
const ChatbotWrapper = () => {
  const location = useLocation();
  const hideChatbotPaths = ['/checkout', '/payment'];
  
  if (hideChatbotPaths.includes(location.pathname)) {
    return null;
  }
  
  return <Chatbot />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CurrencyProvider>
          <LanguageProvider>
            <div className="min-h-screen w-full flex flex-col">
              <Toaster 
                position="top-center"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                  success: {
                    duration: 3000,
                    iconTheme: {
                      primary: '#4ade80',
                      secondary: '#fff',
                    },
                  },
                  error: {
                    duration: 4000,
                    iconTheme: {
                      primary: '#f87171',
                      secondary: '#fff',
                    },
                  }
                }}
              />
              <Navbar />
              <main className="w-full flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin" element={<AdminRoute><AdminDashboardLayout /></AdminRoute>}>
                    <Route index element={<AdminOverview />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="bookings" element={<AdminBookings />} />
                    <Route path="vehicles">
                      <Route path="cars" element={<AdminCars />} />
                      <Route path="bikes" element={<AdminBikes />} />
                    </Route>
                    <Route path="settings" element={<Settings />} />
                  </Route>

                  {/* User Dashboard Routes */}
                  <Route path="/dashboard" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
                    <Route index element={<Overview />} />
                    <Route path="bookings" element={<Bookings />} />
                    <Route path="profile" element={<Profile />} />
                  </Route>

                  {/* Other Protected Routes */}
                  <Route path="/flights" element={<Flights />} />
                  <Route path="/hotels" element={<Hotels />} />
                  <Route path="/tours" element={<Tours />} />
                  <Route path="/cars" element={<Cars />} />
                  <Route path="/bikes" element={<Bikes />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                  
                  {/* Footer Pages */}
                  <Route path="/faqs" element={<FAQs />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/about-us" element={<AboutUs />} />
                  <Route path="/cancellation-policy" element={<CancellationPolicy />} />
                  
                  {/* Fallback Route */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <FooterWrapper />
              <ChatbotWrapper />
            </div>
          </LanguageProvider>
        </CurrencyProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
