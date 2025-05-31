import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaSpinner, 
  FaSearch, 
  FaFilter, 
  FaEdit,
  FaTrash,
  FaPlus,
  FaMapMarkerAlt,
  FaCog,
  FaMoneyBillWave
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCurrency } from '../../../context/CurrencyContext';
import { AdminDashboardAPI, Vehicle, VehicleResponse } from '../../../services/api/adminDashboard.api';

const Cars = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<VehicleResponse['pagination'] | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    name: '',
    type: 'car',
    status: 'available',
    details: {
      image: '',
      location: '',
      price: 0,
      currency: 'USD',
      transmission: 'Automatic',
      fuelType: 'Petrol',
      features: [],
      seats: 4,
      mileageLimit: '250 km/day',
      availableWithDriver: false,
      selfDrive: true,
      minDays: 1,
      securityDeposit: 0
    },
    availableLocations: [],
    popularRoutes: []
  });
  const { currency, convertAmount } = useCurrency();

  useEffect(() => {
    fetchVehicles();
  }, [search, status, page]);

  const fetchVehicles = async () => {
    try {
      setIsLoading(true);
      const data = await AdminDashboardAPI.getVehicles({
          type: 'car',
          status: status !== 'all' ? status : undefined,
          search,
          page,
          limit: 10
      });
      setVehicles(data.vehicles);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      toast.error('Failed to load vehicles');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddVehicle = async () => {
    try {
      await AdminDashboardAPI.addVehicle(formData);
      toast.success('Vehicle added successfully');
      fetchVehicles();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error adding vehicle:', error);
      toast.error('Failed to add vehicle');
    }
  };

  const handleUpdateVehicle = async () => {
    if (!selectedVehicle?.id) return;
    
    try {
      await AdminDashboardAPI.updateVehicle(selectedVehicle.id, formData);
      toast.success('Vehicle updated successfully');
      fetchVehicles();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error updating vehicle:', error);
      toast.error('Failed to update vehicle');
    }
  };

  const handleDeleteVehicle = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;

    try {
      await AdminDashboardAPI.deleteVehicle(id);
      toast.success('Vehicle deleted successfully');
      fetchVehicles();
    } catch (error) {
      console.error('Error deleting vehicle:', error);
      toast.error('Failed to delete vehicle');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as object),
          [child]: type === 'number' ? Number(value) : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? Number(value) : value
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as object),
          [child]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    }
  };

  const handleFeaturesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const features = e.target.value.split(',').map(f => f.trim()).filter(Boolean);
    
    if (formData.details) {
      setFormData({
        ...formData,
        details: {
          ...formData.details,
          features
        }
      });
    }
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const locations = e.target.value.split(',').map(l => l.trim()).filter(Boolean);
    setFormData(prev => ({
      ...prev,
      availableLocations: locations
    }));
  };

  const handleRoutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const routes = e.target.value.split(',').map(r => r.trim()).filter(Boolean);
    setFormData(prev => ({
      ...prev,
      popularRoutes: routes
    }));
  };

  const openAddModal = () => {
    setSelectedVehicle(null);
    setIsEditMode(false);
    setFormData({
      name: '',
      type: 'car',
      status: 'available',
      details: {
        image: '',
        location: '',
        price: 0,
        currency: 'USD',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        features: [],
        seats: 4,
        mileageLimit: '250 km/day',
        availableWithDriver: false,
        selfDrive: true,
        minDays: 1,
        securityDeposit: 0
      },
      availableLocations: [],
      popularRoutes: []
    });
    setIsModalOpen(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsEditMode(true);
    setFormData(vehicle);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-light text-gray-900">Cars Management</h2>
        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 flex items-center"
        >
          <FaPlus className="mr-2" /> Add New Car
        </button>
      </div>

      {/* Filters */}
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
                placeholder="Search cars..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-black focus:border-black"
              />
            </div>
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border border-gray-200 rounded-lg py-2 pl-2 pr-8 focus:ring-black focus:border-black"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="maintenance">Maintenance</option>
                <option value="booked">Booked</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {isLoading ? (
          <div className="col-span-full flex justify-center items-center py-12">
            <FaSpinner className="animate-spin text-4xl text-gray-400" />
          </div>
        ) : vehicles.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500">No cars found</p>
          </div>
        ) : (
          vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              <div className="relative h-48">
                <img
                  src={vehicle.details.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1000";
                  }}
                />
                <div className="absolute top-4 right-4 space-x-2">
                  <button
                    onClick={() => openEditModal(vehicle)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
                  >
                    <FaEdit className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteVehicle(vehicle.id)}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100"
                  >
                    <FaTrash className="text-red-600" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium 
                    ${vehicle.status === 'available' ? 'bg-green-100 text-green-800' : 
                      vehicle.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'}`}>
                    {vehicle.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">{vehicle.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <FaMapMarkerAlt className="mr-2" />
                    {vehicle.details.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaCog className="mr-2" />
                    {vehicle.details.transmission}, {vehicle.details.fuelType}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaMoneyBillWave className="mr-2" />
                    {currency.symbol}{convertAmount(vehicle.details.price)} per day
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {vehicle.details.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600"
                    >
                      {feature}
                    </span>
                  ))}
                  {vehicle.details.features.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                      +{vehicle.details.features.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </motion.div>

      {/* Pagination */}
      {pagination && (
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 rounded-lg">
          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === pagination.pages}
              className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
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
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                >
                  Previous
                </button>
                {[...Array(pagination.pages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setPage(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                      page === i + 1
                        ? 'z-10 bg-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'
                        : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page === pagination.pages}
                  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {isEditMode ? 'Edit Car' : 'Add New Car'}
              </h3>
              
              <div className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h4 className="text-md font-medium text-gray-700 mb-3">Basic Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Car name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        name="status"
                        value={formData.status || 'available'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="available">Available</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="booked">Booked</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                      <input
                        type="text"
                        name="details.image"
                        value={formData.details?.image || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <input
                        type="text"
                        name="details.location"
                        value={formData.details?.location || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="City, Country"
                      />
                    </div>
                  </div>
                </div>

                {/* Pricing & Details */}
                <div>
                  <h4 className="text-md font-medium text-gray-700 mb-3">Pricing & Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price (per day)</label>
                      <input
                        type="number"
                        name="details.price"
                        value={formData.details?.price || 0}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                      <select
                        name="details.currency"
                        value={formData.details?.currency || 'USD'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="INR">INR</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Security Deposit</label>
                      <input
                        type="number"
                        name="details.securityDeposit"
                        value={formData.details?.securityDeposit || 0}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Transmission</label>
                      <select
                        name="details.transmission"
                        value={formData.details?.transmission || 'Automatic'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="Automatic">Automatic</option>
                        <option value="Manual">Manual</option>
                        <option value="Semi-Automatic">Semi-Automatic</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type</label>
                      <select
                        name="details.fuelType"
                        value={formData.details?.fuelType || 'Petrol'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Seats</label>
                      <input
                        type="number"
                        name="details.seats"
                        value={formData.details?.seats || 4}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="4"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mileage Limit</label>
                      <input
                        type="text"
                        name="details.mileageLimit"
                        value={formData.details?.mileageLimit || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="250 km/day"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Days</label>
                      <input
                        type="number"
                        name="details.minDays"
                        value={formData.details?.minDays || 1}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div>
                  <h4 className="text-md font-medium text-gray-700 mb-3">Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="selfDrive"
                        name="details.selfDrive"
                        checked={formData.details?.selfDrive || false}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                      />
                      <label htmlFor="selfDrive" className="ml-2 block text-sm text-gray-700">
                        Available for Self Drive
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="availableWithDriver"
                        name="details.availableWithDriver"
                        checked={formData.details?.availableWithDriver || false}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                      />
                      <label htmlFor="availableWithDriver" className="ml-2 block text-sm text-gray-700">
                        Available with Driver
                      </label>
                    </div>
                  </div>
                </div>

                {/* Lists */}
                <div>
                  <h4 className="text-md font-medium text-gray-700 mb-3">Additional Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Features (comma separated)</label>
                      <input
                        type="text"
                        value={formData.details?.features?.join(', ') || ''}
                        onChange={handleFeaturesChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="GPS, Bluetooth, Air Conditioning"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Available Locations (comma separated)</label>
                      <input
                        type="text"
                        value={formData.availableLocations?.join(', ') || ''}
                        onChange={handleLocationChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Delhi, Mumbai, Bangalore"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Popular Routes (comma separated)</label>
                      <input
                        type="text"
                        value={formData.popularRoutes?.join(', ') || ''}
                        onChange={handleRoutesChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Delhi-Agra, Mumbai-Pune"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 flex justify-end rounded-b-xl">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-700 hover:text-gray-900 mr-2"
              >
                Cancel
              </button>
              <button
                onClick={isEditMode ? handleUpdateVehicle : handleAddVehicle}
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
              >
                {isEditMode ? 'Save Changes' : 'Add Car'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Cars; 