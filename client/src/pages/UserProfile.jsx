import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiHeart, FiSave, FiMapPin, FiEye, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { authAPI, listingsAPI } from '../utils/api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('details'); // 'details' or 'saved'
  const [savedAds, setSavedAds] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    currentPassword: '',
    newPassword: ''
  });

  useEffect(() => {
    if (activeTab === 'saved') {
      fetchSavedAds();
    }
  }, [activeTab]);

  const fetchSavedAds = async () => {
    try {
      setLoading(true);
      const response = await listingsAPI.getSaved(); 
      setSavedAds(response.data.data.listings || []);
    } catch (error) {
      console.log("Error fetching saved ads:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await authAPI.updateProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      });
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveSaved = async (id) => {
    try {
      await listingsAPI.toggleSave(id);
      setSavedAds(prev => prev.filter(ad => ad._id !== id));
      toast.success('Ad removed from saved list');
    } catch (error) {
      toast.error('Failed to remove ad');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Tabs */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-24">
              <div className="flex flex-col items-center p-6 border-b border-gray-100 mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold mb-3 shadow-md">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-lg font-semibold">{user?.name}</h3>
                <p className="text-gray-500 text-sm">{user?.email}</p>
              </div>
              
              <div className="space-y-2">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'details' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <FiUser /> Account Details
                </button>
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'saved' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <FiHeart /> Saved Ads
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="md:w-3/4">
            
            {/* Account Details Tab */}
            {activeTab === 'details' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-xl font-bold mb-6">Edit Profile</h2>
                <form onSubmit={handleUpdateProfile}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        readOnly
                        className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
                        placeholder="07XXXXXXXX"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center gap-2 disabled:opacity-70"
                    >
                      {loading ? 'Saving...' : <><FiSave /> Save Changes</>}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Saved Ads Tab */}
            {activeTab === 'saved' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-xl font-bold mb-6">Saved Ads</h2>
                
                {loading ? (
                  <div className="flex justify-center py-12"><div className="spinner"></div></div>
                ) : savedAds.length === 0 ? (
                  <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <FiHeart className="mx-auto text-gray-300 mb-4" size={48} />
                    <p className="text-gray-500 text-lg">You haven't saved any ads yet.</p>
                    <Link to="/listings" className="text-primary-600 font-medium hover:underline mt-2 inline-block">Browse Listings</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {savedAds.map(ad => (
                      <div key={ad._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 transition-shadow hover:shadow-md">
                        <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={ad.images[0]?.url} alt={ad.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{ad.title}</h3>
                              <button 
                                onClick={() => handleRemoveSaved(ad._id)}
                                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors" 
                                title="Remove"
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                            <div className="flex items-center text-gray-500 text-sm mt-1">
                              <FiMapPin className="mr-1" /> {ad.location?.city}
                            </div>
                            <div className="font-bold text-primary-600 mt-2">
                              LKR {ad.rent?.amount.toLocaleString()}/month
                            </div>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-gray-400 flex items-center gap-1"><FiEye /> {ad.views} views</span>
                            <Link to={`/listings/${ad._id}`} className="text-sm font-semibold text-primary-600 hover:underline">
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;