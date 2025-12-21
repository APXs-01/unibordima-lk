import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiDollarSign, FiUsers, FiFilter, FiX, FiChevronLeft, FiChevronRight, FiWifi, FiWind, FiHome } from 'react-icons/fi';
import { listingsAPI } from '../utils/api';
import { toast } from 'react-toastify';

// Simple Image Slider Component for Card
const ImageSlider = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = (e) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  if (!images || images.length === 0) {
    return <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>;
  }

  return (
    <div className="h-48 relative group overflow-hidden">
      <img
        src={images[currentIndex].url}
        alt={`${title} - ${currentIndex + 1}`}
        className="w-full h-full object-cover transition-transform duration-500"
      />
      
      {/* Navigation Arrows (Only show if more than 1 image) */}
      {images.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <FiChevronLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <FiChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-1.5 h-1.5 rounded-full ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    minRent: '',
    maxRent: '',
    roomType: '',
    gender: ''
  });

  useEffect(() => {
    fetchListings();
  }, [filters]);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const response = await listingsAPI.getAll(filters);
      setListings(response.data.data.listings);
    } catch (error) {
      toast.error('Failed to fetch listings');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({ city: '', minRent: '', maxRent: '', roomType: '', gender: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Available Boarding Places</h1>
          <p className="text-gray-600">Find your perfect accommodation near university</p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FiFilter className="text-primary-600" />
              <h2 className="text-lg font-semibold">Filters</h2>
            </div>
            {(filters.city || filters.minRent || filters.maxRent || filters.roomType || filters.gender) && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
                <FiX /> Clear Filters
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <input type="text" placeholder="City" value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} className="input-field" />
            <input type="number" placeholder="Min Rent" value={filters.minRent} onChange={(e) => setFilters({ ...filters, minRent: e.target.value })} className="input-field" />
            <input type="number" placeholder="Max Rent" value={filters.maxRent} onChange={(e) => setFilters({ ...filters, maxRent: e.target.value })} className="input-field" />
            <select value={filters.roomType} onChange={(e) => setFilters({ ...filters, roomType: e.target.value })} className="input-field">
              <option value="">All Room Types</option>
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="shared">Shared</option>
            </select>
            <select value={filters.gender} onChange={(e) => setFilters({ ...filters, gender: e.target.value })} className="input-field">
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="any">Any</option>
            </select>
          </div>
        </motion.div>

        {/* Listings Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>
        ) : listings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No listings found.</p>
            <button onClick={clearFilters} className="text-primary-600 font-medium hover:underline">Clear filters to see all listings</button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing, index) => (
              <motion.div
                key={listing._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Slider */}
                <div className="relative">
                  <ImageSlider images={listing.images} title={listing.title} />
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    listing.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {listing.status}
                  </div>
                </div>

                <Link to={`/listings/${listing._id}`} className="flex-1 flex flex-col p-5">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1 text-gray-900 line-clamp-1">{listing.title}</h3>
                    
                    <div className="flex items-center text-gray-500 mb-4 text-sm">
                      <FiMapPin size={14} className="mr-1" />
                      <span className="truncate">{listing.location?.address}, {listing.location?.city}</span>
                    </div>

                    {/* Quick Amenities Tags */}
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {listing.features?.wifi && (
                        <span className="flex items-center gap-1 text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-md">
                          <FiWifi /> WiFi
                        </span>
                      )}
                      {listing.features?.ac && (
                        <span className="flex items-center gap-1 text-xs bg-cyan-50 text-cyan-600 px-2 py-1 rounded-md">
                          <FiWind /> A/C
                        </span>
                      )}
                      {listing.features?.furnished && (
                        <span className="flex items-center gap-1 text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded-md">
                          <FiHome /> Furnished
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price & Capacity Footer */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-primary-600 font-bold text-lg">
                        <FiDollarSign />
                        <span>{listing.rent?.amount.toLocaleString()} <span className="text-sm font-normal text-gray-500">/mo</span></span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600 text-sm font-medium">
                        <FiUsers size={16} />
                        <span className="capitalize">{listing.features?.roomType}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-500">
                       <span>{listing.capacity?.availableBeds} beds left</span>
                       <span className="capitalize text-gray-400">{listing.gender} Only</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;