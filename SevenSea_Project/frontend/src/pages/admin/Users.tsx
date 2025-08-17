import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FaUsers, 
  FaSpinner, 
  FaSearch, 
  FaFilter, 
  FaSort,
  FaEye,
  FaEllipsisV,
  FaUserSlash,
  FaTrash,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { AdminDashboardAPI, GetUsersParams, User, UserResponse } from '../../services/api/adminDashboard.api';
import { formatDate } from '../../utils/dateUtils';
import { useCurrency } from '../../context/CurrencyContext';
import { ModalContext } from './AdminDashboardLayout';

const EyeIcon = () => (
  <svg 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const Users = () => {
  const { currency, rates } = useCurrency();
  const { setModalContent } = useContext(ModalContext);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<GetUsersParams['status']>('all');
  const [sortBy, setSortBy] = useState('createdAt:desc');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<UserResponse['pagination']>({ 
    total: 0, 
    pages: 1, 
    page: 1, 
    limit: 10 
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedAction, setSelectedAction] = useState<{ type: 'ban' | 'delete', userId: number } | null>(null);
  const [openActionMenu, setOpenActionMenu] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [selectedStatus]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await AdminDashboardAPI.getUsers({ status: selectedStatus });
      setUsers(response.users);
      setPagination(response.pagination);
      setError(null);
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (status: GetUsersParams['status']) => {
    setSelectedStatus(status);
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setModalContent(
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">User Details</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Name</label>
            <p className="mt-1 text-sm text-gray-900">{user.name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Email</label>
            <p className="mt-1 text-sm text-gray-900">{user.email}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Status</label>
            <p className="mt-1">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                ${user.status === 'active' ? 'bg-green-100 text-green-800' : 
                  user.status === 'suspended' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'}`}>
                {user.status}
              </span>
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Join Date</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(user.createdAt)}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Total Bookings</label>
            <p className="mt-1 text-sm text-gray-900">{user.totalBookings}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Total Spending</label>
            <p className="mt-1 text-sm text-gray-900">{formatAmount(user.totalSpending || 0)}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setModalContent(null)}
            className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    );
  };

  const handleViewLocation = async (userId: number) => {
    try {
      setModalContent(
        <div className="text-center py-4">
          <FaSpinner className="animate-spin inline-block text-3xl text-gray-400 mb-4" />
          <p>Fetching user location...</p>
        </div>
      );
      
      const locationData = await AdminDashboardAPI.getUserLocation(userId);
      
      if (!locationData) {
        setModalContent(
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">User Location</h3>
            <p className="text-gray-500 mb-4">Location data not available for this user.</p>
            <div className="flex justify-end">
              <button
                onClick={() => setModalContent(null)}
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
              >
                Close
              </button>
            </div>
          </div>
        );
        return;
      }
      
      // Format location for display
      const { latitude, longitude, lastUpdate } = locationData;
      
      setModalContent(
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">User Location</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Coordinates</label>
              <p className="mt-1 text-sm text-gray-900">
                {latitude.toFixed(6)}, {longitude.toFixed(6)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Last Updated</label>
              <p className="mt-1 text-sm text-gray-900">
                {lastUpdate.toLocaleString()}
              </p>
            </div>
            <div className="mt-4 bg-gray-100 p-4 rounded-md">
              <div className="h-48 rounded-md flex items-center justify-center overflow-hidden">
                <iframe 
                  src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`} 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  style={{border:0}} 
                  allowFullScreen 
                  aria-hidden="false" 
                  tabIndex={0}
                ></iframe>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setModalContent(null)}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      );
    } catch (error) {
      console.error('Error viewing user location:', error);
      toast.error('Failed to fetch user location');
      setModalContent(null);
    }
  };

  const handleAction = (type: 'ban' | 'delete', userId: number) => {
    setSelectedAction({ type, userId });
    setModalContent(
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {type === 'ban' ? 'Ban User' : 'Delete User'}
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Are you sure you want to {type} this user? This action cannot be undone.
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={() => setModalContent(null)}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmAction}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${
              type === 'ban'
                ? 'bg-yellow-600 hover:bg-yellow-700'
                : 'bg-red-600 hover:bg-red-700'
            } transition-colors`}
          >
            Confirm
          </button>
        </div>
      </div>
    );
  };

  const handleConfirmAction = async () => {
    if (!selectedAction) return;

    try {
      if (selectedAction.type === 'ban') {
        await AdminDashboardAPI.banUser(selectedAction.userId);
        toast.success('User banned successfully');
      } else {
        await AdminDashboardAPI.deleteUser(selectedAction.userId);
        toast.success('User deleted successfully');
      }
      fetchUsers();
    } catch (err) {
      toast.error(`Failed to ${selectedAction.type} user`);
      console.error(`Error ${selectedAction.type}ing user:`, err);
    } finally {
      setModalContent(null);
      setSelectedAction(null);
    }
  };

  // Helper function for currency conversion
  const formatAmount = (amount: number) => {
    if (!rates[currency.code]) {
      return `${currency.symbol}${amount.toLocaleString()}`;
    }
    const convertedAmount = amount * (rates[currency.code] / rates['INR']);
    return `${currency.symbol}${Math.round(convertedAmount).toLocaleString()}`;
  };

  if (loading) return <div className="p-4">Loading users...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-black focus:border-black"
              />
            </div>
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={selectedStatus}
                onChange={(e) => handleStatusChange(e.target.value as GetUsersParams['status'])}
                className="border border-gray-200 rounded-lg py-2 pl-2 pr-8 focus:ring-black focus:border-black"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="banned">Banned</option>
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FaSort className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-lg py-2 pl-2 pr-8 focus:ring-black focus:border-black"
            >
              <option value="createdAt:desc">Newest First</option>
              <option value="createdAt:asc">Oldest First</option>
              <option value="name:asc">Name A-Z</option>
              <option value="name:desc">Name Z-A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users List */}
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
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Join Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Bookings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spending
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center">
                    <FaSpinner className="animate-spin inline-block text-4xl text-gray-400" />
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <FaUsers className="text-gray-500" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${user.status === 'active' ? 'bg-green-100 text-green-800' : 
                          user.status === 'suspended' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.totalBookings || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatAmount(user.totalSpending || 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleViewUser(user)}
                          className="p-2 rounded-md transition-colors hover:bg-gray-100 bg-transparent border border-black w-8 h-8 flex items-center justify-center"
                          title="View Details"
                        >
                          <EyeIcon />
                        </button>
                        <button
                          onClick={() => handleViewLocation(user.id)}
                          className="p-2 rounded-md transition-colors hover:bg-gray-100 bg-transparent border border-black w-8 h-8 flex items-center justify-center"
                          title="View User Location"
                        >
                          <FaMapMarkerAlt className="text-gray-600" />
                        </button>
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              handleAction(e.target.value as 'ban' | 'delete', user.id);
                              e.target.value = '';
                            }
                          }}
                          className="border border-gray-300 rounded-md text-sm py-1 px-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-black hover:border-gray-400 transition-colors bg-white"
                          defaultValue=""
                        >
                          <option value="" disabled className="text-gray-500">Select User Action</option>
                          {user.status !== 'banned' && <option value="ban" className="hover:bg-gray-100">Ban User</option>}
                          <option value="delete" className="hover:bg-gray-100">Delete User</option>
                        </select>
                      </div>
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
    </div>
  );
};

export default Users; 