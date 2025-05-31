import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

// Configure axios to use the backend URL
axios.defaults.baseURL = 'http://localhost:3000';

// Add axios interceptor for authentication
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  profileImage?: string;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  adminLogin: (email: string, password: string) => Promise<void>;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
  }) => Promise<void>;
  logout: () => void;
  googleAuth: (token: string) => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const adminToken = localStorage.getItem('adminToken');
    
    if (adminToken) {
      // Verify admin token
      axios.get('/api/admin/profile', {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
        .then(response => {
          setUser(response.data.user);
          setIsAdmin(true);
        })
        .catch(() => {
          localStorage.removeItem('adminToken');
          setIsAdmin(false);
        })
        .finally(() => {
          setLoading(false);
        });
    } else if (token) {
      // Verify normal user token
      axios.get('/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(response => {
          setUser(response.data);
          setIsAdmin(false);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post('/api/users/login', { email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      setIsAdmin(false);
      toast.success('Login successful!');
    } catch (error) {
      toast.error('Invalid email or password');
      throw error;
    }
  };

  const adminLogin = async (email: string, password: string) => {
    try {
      const response = await axios.post('/api/admin/auth/login', { email, password });
      const { token, user } = response.data;
      localStorage.setItem('adminToken', token);
      setUser(user);
      setIsAdmin(true);
      toast.success('Admin login successful!');
    } catch (error) {
      toast.error('Invalid admin credentials');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
    setUser(null);
    setIsAdmin(false);
    toast.success('Logged out successfully');
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
  }) => {
    try {
      const response = await axios.post('/api/users/register', userData);
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      toast.success('Registration successful!');
    } catch (error: any) {
      console.error('Registration error details:', error.response?.data);
      
      // Show specific error message if available
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.data?.errors) {
        // Handle validation errors
        const validationErrors = error.response.data.errors;
        const errorMessage = validationErrors.map((err: any) => 
          Object.values(err.constraints || {}).join(', ')
        ).join('; ');
        toast.error(errorMessage || 'Invalid form data. Please check your inputs.');
      } else {
        toast.error('Registration failed. Please try again.');
      }
      
      throw error;
    }
  };

  const googleAuth = async (token: string) => {
    try {
      const response = await axios.post('/api/users/auth/google', { token });
      const { token: authToken, user } = response.data;
      localStorage.setItem('token', authToken);
      setUser(user);
      toast.success('Google login successful!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Google login failed');
      throw error;
    }
  };

  const updateUser = async (userData: Partial<User>) => {
    try {
      const response = await axios.put('/api/users/profile/update', userData);
      setUser(response.data.user);
      toast.success('Profile updated successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
      throw error;
    }
  };

  const value = {
    user,
    loading,
    isAdmin,
    login,
    adminLogin,
    register,
    logout,
    googleAuth,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};