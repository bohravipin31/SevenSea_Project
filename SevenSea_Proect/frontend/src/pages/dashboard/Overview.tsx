import { useState, useEffect } from 'react';
import { FaPlane, FaHotel, FaRoute, FaCar, FaSpinner, FaChartBar, FaWallet, FaCalendar, FaBookmark } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCurrency } from '../../context/CurrencyContext';
import { UserDashboardAPI, BookingSummary } from '../../services/api/userDashboard.api';

const Overview = () => {
  const [summary, setSummary] = useState<BookingSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { currency, convertAmount } = useCurrency();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setIsLoading(true);
        const data = await UserDashboardAPI.getDashboardSummary();
        console.log('Dashboard summary API response:', data);
        console.log('Total spending:', data.totalSpending);
        console.log('Bookings by status:', data.bookingsByStatus);
        setSummary(data);
      } catch (error) {
        console.error('Error fetching dashboard summary:', error);
        toast.error('Failed to load dashboard summary');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSummary();
  }, []);

  const getBookingTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'flight':
        return <FaPlane />;
      case 'hotel':
        return <FaHotel />;
      case 'tour':
        return <FaRoute />;
      case 'car':
        return <FaCar />;
      default:
        return <FaCalendar />;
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center">
            <div className="p-3 bg-gray-50 rounded-lg">
              <FaCalendar className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Bookings</p>
              <h3 className="text-2xl font-semibold text-gray-900">{summary?.totalBookings || 0}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center">
            <div className="p-3 bg-gray-50 rounded-lg">
              <FaWallet className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Spending</p>
              <h3 className="text-2xl font-semibold text-gray-900">
                {currency.symbol}{convertAmount(summary?.totalSpending || 0)}
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center">
            <div className="p-3 bg-gray-50 rounded-lg">
              <FaChartBar className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Bookings</p>
              <h3 className="text-2xl font-semibold text-gray-900">
                {summary?.bookingsByStatus?.find(s => s.status === 'active')?.count || 0}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings by Type */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Bookings by Type</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {summary?.bookingsByType?.length ? (
            summary.bookingsByType.map((type) => (
              <div key={type.type} className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-gray-200 transition-colors duration-200">
                <div className="flex items-center">
                  <div className="p-2 bg-white rounded-md shadow-sm">
                    {getBookingTypeIcon(type.type)}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 capitalize">{type.type}</p>
                    <p className="text-lg font-semibold text-gray-700">{type.count}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 md:col-span-4 py-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                  <FaBookmark className="text-gray-400 text-xl" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">No Bookings Yet</h3>
                <p className="text-gray-500">Start your journey by making your first booking!</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900">Recent Bookings</h3>
        </div>
        <div className="border-t border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {summary && summary.recentBookings && summary.recentBookings.length > 0 ? (
                summary.recentBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="p-2 bg-gray-100 rounded-md mr-3">
                          {getBookingTypeIcon(booking.type)}
                        </div>
                        <span className="text-sm font-medium text-gray-900 capitalize">{booking.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${booking.status === 'completed' ? 'bg-green-100 text-green-800' : 
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-gray-100 text-gray-800'}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {currency.symbol}{convertAmount(booking.payment.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No recent bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Overview; 