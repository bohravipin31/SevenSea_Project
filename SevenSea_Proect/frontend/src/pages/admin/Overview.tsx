import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers, 
  FaBookmark, 
  FaMoneyBillWave, 
  FaCalendarCheck,
  FaCar,
  FaSpinner,
  FaChartLine
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCurrency } from '../../context/CurrencyContext';
import { AdminDashboardAPI, DashboardStats, UserActivity } from '../../services/api/adminDashboard.api';

const Overview = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currency, convertAmount } = useCurrency();
  const [userActivities, setUserActivities] = useState<UserActivity[]>([]);

  useEffect(() => {
    fetchDashboardStats();
    fetchUserActivities();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setIsLoading(true);
      const data = await AdminDashboardAPI.getDashboardStats();
      console.log('📊 Dashboard data received in component:', data);
      console.log('📊 Total Users:', data.totalUsers);
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      toast.error('Failed to load dashboard statistics');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserActivities = async () => {
    try {
      const data = await AdminDashboardAPI.getUserActivities({ limit: 10 });
      console.log('📊 User activities data:', data);
      setUserActivities(data.activities);
    } catch (error) {
      console.error('Error fetching user activities:', error);
      toast.error('Failed to load user activities');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-4xl text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className="p-3 bg-blue-50 rounded-lg">
              <FaUsers className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <h3 className="text-2xl font-semibold text-gray-900">{stats?.totalUsers || 0}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className="p-3 bg-green-50 rounded-lg">
              <FaBookmark className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Bookings</p>
              <h3 className="text-2xl font-semibold text-gray-900">{stats?.totalBookings || 0}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <FaMoneyBillWave className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <h3 className="text-2xl font-semibold text-gray-900">
                {currency.symbol}{convertAmount(stats?.totalRevenue || 0)}
              </h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className="p-3 bg-purple-50 rounded-lg">
              <FaCalendarCheck className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Bookings</p>
              <h3 className="text-2xl font-semibold text-gray-900">{stats?.activeBookings || 0}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className="p-3 bg-red-50 rounded-lg">
              <FaCar className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Vehicles</p>
              <h3 className="text-2xl font-semibold text-gray-900">{stats?.totalVehicles || 0}</h3>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-4">Booking Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats?.bookingsByType.map((type) => (
            <div key={type.type} className="bg-gray-50 rounded-lg p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 capitalize">{type.type}</span>
                <span className="text-lg font-semibold text-gray-900">{type.count}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${(type.count / stats.totalBookings) * 100}%`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">User Activities</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {userActivities.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No user activities found
            </div>
          ) : (
            userActivities
              // Remove duplicate activities by comparing action and timestamp
              .filter((activity, index, self) => 
                index === self.findIndex((a) => 
                  a.action === activity.action && 
                  a.createdAt === activity.createdAt
                )
              )
              .map((activity) => (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <FaChartLine className="text-gray-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">
                        by {activity.user.name} • {new Date(activity.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Overview; 