import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlane, FaHotel, FaRoute, FaCar, FaSpinner, FaFilter, FaSort } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCurrency } from '../../context/CurrencyContext';
import { UserDashboardAPI, BookingDetails } from '../../services/api/userDashboard.api';

const Bookings = () => {
  const [bookings, setBookings] = useState<BookingDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const { currency, rates } = useCurrency();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const data = await UserDashboardAPI.getUserBookings();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const getBookingTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'flight':
        return <FaPlane className="text-blue-500" />;
      case 'hotel':
        return <FaHotel className="text-green-500" />;
      case 'tour':
        return <FaRoute className="text-purple-500" />;
      case 'car':
        return <FaCar className="text-yellow-500" />;
      default:
        return null;
    }
  };

  const convertAmount = (amount: number, fromCurrency: string = 'EUR') => {
    if (!rates || !rates[currency.code] || !rates[fromCurrency]) return amount;
    return Math.round((amount * rates[currency.code]) / rates[fromCurrency]);
  };

  const filteredAndSortedBookings = bookings
    .filter(booking => filterType === 'all' || booking.type.toLowerCase() === filterType)
    .filter(booking => filterStatus === 'all' || booking.status.toLowerCase() === filterStatus)
    .sort((a, b) => {
      if (sortBy === 'date') {
        return sortOrder === 'desc'
          ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (sortBy === 'amount') {
        return sortOrder === 'desc'
          ? b.payment.amount - a.payment.amount
          : a.payment.amount - b.payment.amount;
      }
      return 0;
    });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-4xl text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters and Sorting */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="form-select rounded-lg border-gray-200 text-sm focus:border-black focus:ring-black bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <option value="all">All Types</option>
                <option value="flight">Flights</option>
                <option value="hotel">Hotels</option>
                <option value="tour">Tours</option>
                <option value="car">Cars</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="form-select rounded-lg border-gray-200 text-sm focus:border-black focus:ring-black bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FaSort className="text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select rounded-lg border-gray-200 text-sm focus:border-black focus:ring-black bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
              </select>
            </div>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <FaSort className={`text-gray-400 transform ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Booking Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedBookings.length > 0 ? (
                filteredAndSortedBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="p-2 bg-gray-100 rounded-md">
                          {getBookingTypeIcon(booking.type)}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900 capitalize">{booking.type}</p>
                          {booking.details?.destination && (
                            <p className="text-sm text-gray-500">{booking.details.destination}</p>
                          )}
                          {booking.details?.startDate && (
                            <p className="text-xs text-gray-500">
                              {new Date(booking.details.startDate).toLocaleDateString()} 
                              {booking.details.endDate && ` - ${new Date(booking.details.endDate).toLocaleDateString()}`}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${booking.status === 'completed' ? 'bg-green-100 text-green-800' : 
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {currency.symbol}{convertAmount(booking.payment.amount, booking.payment.currency)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No bookings found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Empty State */}
      {filteredAndSortedBookings.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <p className="text-gray-500"></p>
        </motion.div>
      )}
    </div>
  );
};

export default Bookings; 