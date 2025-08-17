import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPlane, 
  FaHotel, 
  FaRoute, 
  FaCar, 
  FaSpinner, 
  FaFilter, 
  FaSort,
  FaCalendar,
  FaCheck,
  FaTimes,
  FaEye,
  FaEdit
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCurrency } from '../../context/CurrencyContext';
import { AdminDashboardAPI, Booking, BookingResponse } from '../../services/api/adminDashboard.api';

const Bookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [dateRange, setDateRange] = useState<{ start: Date; end: Date } | null>(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<BookingResponse['pagination'] | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { currency } = useCurrency();

  const convertAmount = (amount: number, fromCurrency: string = 'USD') => {
    const rates: Record<string, number> = {
      USD: 1,
      EUR: 0.9,
      GBP: 0.75,
      INR: 75
    };
    
    return Math.round((amount / rates[fromCurrency]) * rates[currency.code]);
  };

  useEffect(() => {
    fetchBookings();
  }, [filterType, filterStatus, sortBy, sortOrder, page]);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      
      const params: any = {
        page,
        limit: 10
      };
      
      if (filterType !== 'all') {
        params.type = filterType;
      }
      
      if (filterStatus !== 'all') {
        params.status = filterStatus;
      }
      
      if (dateRange) {
        params.dateRange = dateRange;
      }
      
      if (sortBy === 'date') {
        params.sortBy = `createdAt:${sortOrder}`;
      } else if (sortBy === 'amount') {
        params.sortBy = `payment.amount:${sortOrder}`;
      }
      
      const response = await AdminDashboardAPI.getBookings(params);
      setBookings(response.bookings);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId: number, newStatus: string) => {
    try {
      await AdminDashboardAPI.updateBookingStatus(bookingId, newStatus);
      toast.success('Booking status updated successfully');
      fetchBookings();
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Error updating booking status:', error);
      toast.error('Failed to update booking status');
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
        return <FaCalendar className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-gray-200 rounded-lg py-2 pl-2 pr-8 focus:ring-black focus:border-black"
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
                className="border border-gray-200 rounded-lg py-2 pl-2 pr-8 focus:ring-black focus:border-black"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <input
              type="date"
              value={dateRange?.start ? dateRange.start.toISOString().split('T')[0] : ''}
              onChange={(e) => setDateRange(prev => prev ? { ...prev, start: new Date(e.target.value) } : null)}
              className="border border-gray-200 rounded-lg py-2 px-3 focus:ring-black focus:border-black"
            />
            <input
              type="date"
              value={dateRange?.end ? dateRange.end.toISOString().split('T')[0] : ''}
              onChange={(e) => setDateRange(prev => prev ? { ...prev, end: new Date(e.target.value) } : null)}
              className="border border-gray-200 rounded-lg py-2 px-3 focus:ring-black focus:border-black"
            />
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-md overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Booking Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center">
                    <FaSpinner className="animate-spin inline-block text-4xl text-gray-400" />
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No bookings found
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                            {getBookingTypeIcon(booking.type)}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 capitalize">
                            {booking.type}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.details.destination || 'N/A'}
                          </div>
                          {booking.details.startDate && (
                            <div className="text-xs text-gray-500">
                              {new Date(booking.details.startDate).toLocaleDateString()}
                              {booking.details.endDate && 
                                ` - ${new Date(booking.details.endDate).toLocaleDateString()}`}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{booking.user.name}</div>
                      <div className="text-sm text-gray-500">{booking.user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${booking.status === 'completed' ? 'bg-green-100 text-green-800' : 
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-red-100 text-red-800'}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {currency.symbol}
                      {convertAmount(booking.payment.amount, booking.payment.currency)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => {
                          setSelectedBooking(booking);
                          setIsViewModalOpen(true);
                        }}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <FaEye />
                      </button>
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                            className="text-green-600 hover:text-green-900"
                          >
                            <FaCheck />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                            className="text-red-600 hover:text-red-900"
                          >
                            <FaTimes />
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleUpdateStatus(booking.id, 'completed')}
                          className="text-green-600 hover:text-green-900"
                        >
                          <FaCheck />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === pagination.pages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">{(page - 1) * 10 + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(page * 10, pagination.total)}
                  </span>{' '}
                  of <span className="font-medium">{pagination.total}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  {[...Array(pagination.pages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i + 1)}
                      className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium ${
                        page === i + 1
                          ? 'z-10 bg-black text-white border-black'
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === pagination.pages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* View Booking Modal */}
      {isViewModalOpen && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-lg w-full mx-4"
          >
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Booking Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Type</label>
                  <p className="mt-1 text-sm text-gray-900 capitalize">{selectedBooking.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">User</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedBooking.user.name}</p>
                  <p className="text-sm text-gray-500">{selectedBooking.user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <p className="mt-1">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${selectedBooking.status === 'completed' ? 'bg-green-100 text-green-800' : 
                        selectedBooking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        selectedBooking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'}`}>
                      {selectedBooking.status}
                    </span>
                  </p>
                </div>
                {selectedBooking.details.destination && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Destination</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedBooking.details.destination}</p>
                  </div>
                )}
                {selectedBooking.details.startDate && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Dates</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {new Date(selectedBooking.details.startDate).toLocaleDateString()}
                      {selectedBooking.details.endDate && 
                        ` - ${new Date(selectedBooking.details.endDate).toLocaleDateString()}`}
                    </p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">Amount</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {currency.symbol}
                    {convertAmount(selectedBooking.payment.amount, selectedBooking.payment.currency)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 flex justify-end rounded-b-xl">
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Bookings; 