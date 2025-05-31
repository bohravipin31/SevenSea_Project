import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCog, FaUserShield, FaChartLine, FaShieldAlt, FaSpinner } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { AdminDashboardAPI } from '../../services/api/adminDashboard.api';
import { useAuth } from '../../context/AuthContext';

interface AdminProfile {
  id: number;
  name: string;
  email: string;
  adminId: string;
  lastLogin: string;
}

interface SystemSettings {
  sessionTimeout: number;
  paginationLimit: number;
  statsRefreshInterval: number;
  loggingLevel: 'debug' | 'info' | 'warn' | 'error';
}

const Settings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [adminProfile, setAdminProfile] = useState<AdminProfile | null>(null);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    sessionTimeout: 30,
    paginationLimit: 10,
    statsRefreshInterval: 5,
    loggingLevel: 'info'
  });

  useEffect(() => {
    fetchAdminProfile();
  }, []);

  const fetchAdminProfile = async () => {
    try {
      setLoading(true);
      const profile = await AdminDashboardAPI.getAdminProfile();
      if (profile) {
        setAdminProfile(profile);
      } else {
        toast.error('No admin profile data received');
      }
    } catch (error) {
      console.error('Error fetching admin profile:', error);
      toast.error('Failed to load admin profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSystemSettingsChange = (key: keyof SystemSettings, value: any) => {
    setSystemSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    try {
      setSaving(true);
      await AdminDashboardAPI.updateSystemSettings(systemSettings);
      toast.success('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      toast.error('Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-4xl text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Admin Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <FaUserShield className="text-2xl text-gray-900" />
            <h3 className="text-lg font-medium text-gray-900">Admin Profile</h3>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {adminProfile && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500">Name</label>
                <p className="mt-1 text-sm text-gray-900">{adminProfile.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Email</label>
                <p className="mt-1 text-sm text-gray-900">{adminProfile.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Admin ID</label>
                <p className="mt-1 text-sm text-gray-900">{adminProfile.adminId}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Last Login</label>
                <p className="mt-1 text-sm text-gray-900">{new Date(adminProfile.lastLogin).toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* System Settings Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <FaCog className="text-2xl text-gray-900" />
            <h3 className="text-lg font-medium text-gray-900">System Settings</h3>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                value={systemSettings.sessionTimeout}
                onChange={(e) => handleSystemSettingsChange('sessionTimeout', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                min="5"
                max="120"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pagination Limit
              </label>
              <input
                type="number"
                value={systemSettings.paginationLimit}
                onChange={(e) => handleSystemSettingsChange('paginationLimit', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                min="5"
                max="100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stats Refresh Interval (minutes)
              </label>
              <input
                type="number"
                value={systemSettings.statsRefreshInterval}
                onChange={(e) => handleSystemSettingsChange('statsRefreshInterval', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black"
                min="1"
                max="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logging Level
              </label>
              <select
                value={systemSettings.loggingLevel}
                onChange={(e) => handleSystemSettingsChange('loggingLevel', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black"
              >
                <option value="debug">Debug</option>
                <option value="info">Info</option>
                <option value="warn">Warn</option>
                <option value="error">Error</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleSaveSettings}
              disabled={saving}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              {saving ? (
                <span className="flex items-center">
                  <FaSpinner className="animate-spin mr-2" />
                  Saving...
                </span>
              ) : (
                'Save Settings'
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Security Settings Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <FaShieldAlt className="text-2xl text-gray-900" />
            <h3 className="text-lg font-medium text-gray-900">Security Settings</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h4>
                <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
              </div>
              <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800">
                Enable
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">IP Whitelisting</h4>
                <p className="text-sm text-gray-500">Restrict admin access to specific IP addresses</p>
              </div>
              <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800">
                Configure
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings; 