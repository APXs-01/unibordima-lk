import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiList, FiStar, FiPlus, FiLogOut } from 'react-icons/fi';
import { listingsAPI } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import AddListing from './AddListing';
import ManageListings from './ManageListings';
import ManageReviews from './ManageReviews';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalListings: 0,
    availableListings: 0,
    totalReviews: 0,
    totalViews: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await listingsAPI.getStats();
      const data = response.data.data;
      
      const totalListings = data.totalListings;
      const availableListings = data.byStatus?.find(s => s._id === 'available')?.count || 0;
      
      setStats({
        totalListings,
        availableListings,
        totalReviews: 0,
        totalViews: data.totalViews
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold gradient-text mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage your listings and reviews</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Link
          to="/admin/manage-listings"
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition card-hover"
        >
          <FiList className="text-primary-600 mb-2" size={32} />
          <h3 className="text-xl font-bold">Manage Listings</h3>
          <p className="text-gray-500 text-sm mt-1">View and edit all listings</p>
        </Link>

        <Link
          to="/admin/manage-reviews"
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition card-hover"
        >
          <FiStar className="text-secondary-600 mb-2" size={32} />
          <h3 className="text-xl font-bold">Manage Reviews</h3>
          <p className="text-gray-500 text-sm mt-1">Moderate user reviews</p>
        </Link>

        <Link
          to="/admin/add-listing"
          className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-6 rounded-xl shadow-md hover:shadow-xl transition card-hover"
        >
          <FiPlus className="mb-2" size={32} />
          <h3 className="text-xl font-bold">Add New Listing</h3>
          <p className="text-gray-100 text-sm mt-1">Create a new listing</p>
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">Quick Stats</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{stats.totalListings}</div>
              <div className="text-gray-600 mt-1">Total Listings</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{stats.availableListings}</div>
              <div className="text-gray-600 mt-1">Available</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg">
              <div className="text-3xl font-bold text-yellow-600">{stats.totalReviews}</div>
              <div className="text-gray-600 mt-1">Total Reviews</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{stats.totalViews}</div>
              <div className="text-gray-600 mt-1">Total Views</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/admin" className="text-2xl font-bold gradient-text">
              UniBordima Admin
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/" className="text-gray-600 hover:text-primary-600">
                View Site
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Routes>
          <Route index element={<DashboardHome />} />
          <Route path="add-listing" element={<AddListing />} />
          <Route path="manage-listings" element={<ManageListings />} />
          <Route path="manage-reviews" element={<ManageReviews />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
