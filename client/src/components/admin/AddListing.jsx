import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiX, FiMapPin, FiDollarSign, FiHome, FiUsers, FiSearch } from 'react-icons/fi';
import { listingsAPI } from '../../utils/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const LocationMarker = ({ position, setPosition }) => {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });

  return position ? <Marker position={position} /> : null;
};

const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13);
    }
  }, [center, map]);
  return null;
};

const AddListing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Default map center (Colombo)
  const defaultCenter = [6.9271, 79.8612]; 

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rent: { amount: '', currency: 'LKR', period: 'monthly' },
    location: {
      address: '', city: '', district: '',
      coordinates: { latitude: '', longitude: '' },
      nearbyUniversity: { name: '', distance: '' }
    },
    features: {
      roomType: 'single', furnished: false, attachedBathroom: false,
      wifi: false, parking: false, meals: 'none', ac: false, laundry: false
    },
    rules: { petsAllowed: false, smokingAllowed: false, guestPolicy: '', quietHours: '', other: [] },
    capacity: { totalBeds: '', availableBeds: '' },
    gender: 'any',
    contact: { name: '', phone: '', whatsapp: '', email: '' },
    status: 'available'
  });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 10) {
      toast.error('Maximum 10 images allowed');
      return;
    }
    setImages([...images, ...files]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleLocationSelect = (latlng) => {
    setFormData({
      ...formData,
      location: {
        ...formData.location,
        coordinates: { latitude: latlng.lat, longitude: latlng.lng }
      }
    });
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery + ', Sri Lanka')}`
      );
      const data = await response.json();

      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        const newLat = parseFloat(lat);
        const newLng = parseFloat(lon);

        setFormData({
          ...formData,
          location: {
            ...formData.location,
            coordinates: { latitude: newLat, longitude: newLng }
          }
        });
      } else {
        toast.error('Location not found');
      }
    } catch (error) {
      toast.error('Error searching location');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.location.coordinates.latitude || !formData.location.coordinates.longitude) {
      toast.error('Please select a location on the map');
      return;
    }
    setLoading(true);
    try {
      const submitData = new FormData();
      images.forEach((image) => submitData.append('images', image));
      submitData.append('data', JSON.stringify(formData));
      await listingsAPI.create(submitData);
      toast.success('Listing created successfully!');
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h1 className="text-3xl font-bold gradient-text mb-8">Add New Listing</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <FiHome className="mr-2" /> Basic Information
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="input-field" placeholder="e.g., Spacious Room Near SLIIT" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field" placeholder="Describe the boarding place..." />
              </div>
            </div>

            {/* Rent Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <FiDollarSign className="mr-2" /> Rent Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (LKR) *</label>
                  <input type="number" required value={formData.rent.amount} onChange={(e) => setFormData({ ...formData, rent: { ...formData.rent, amount: e.target.value } })} className="input-field" placeholder="15000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
                  <select value={formData.rent.period} onChange={(e) => setFormData({ ...formData, rent: { ...formData.rent, period: e.target.value } })} className="input-field">
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                    <option value="daily">Daily</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <FiMapPin className="mr-2" /> Location
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                  <input type="text" required value={formData.location.address} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })} className="input-field" placeholder="123 Main Street" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input type="text" required value={formData.location.city} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, city: e.target.value } })} className="input-field" placeholder="Malabe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                  <input type="text" value={formData.location.district} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, district: e.target.value } })} className="input-field" placeholder="Colombo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nearby University</label>
                  <input type="text" value={formData.location.nearbyUniversity.name} onChange={(e) => setFormData({ ...formData, location: { ...formData.location, nearbyUniversity: { ...formData.location.nearbyUniversity, name: e.target.value } } })} className="input-field" placeholder="SLIIT" />
                </div>
              </div>

              {/* Map Section */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Pin Location on Map *</label>
                
                {/* Search Bar - FIXED CLASS HERE */}
                <div className="flex gap-2 mb-3">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiSearch className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleSearch())}
                      className="input-field !pl-12" 
                      placeholder="Search city (e.g., Malabe, Nugegoda)"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50"
                  >
                    {isSearching ? '...' : 'Search'}
                  </button>
                </div>

                <div className="h-64 w-full rounded-lg overflow-hidden border border-gray-300 z-0 relative">
                  <MapContainer 
                    center={defaultCenter} 
                    zoom={13} 
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {formData.location.coordinates.latitude && (
                      <MapUpdater center={[formData.location.coordinates.latitude, formData.location.coordinates.longitude]} />
                    )}

                    <LocationMarker 
                      position={
                        formData.location.coordinates.latitude 
                        ? [formData.location.coordinates.latitude, formData.location.coordinates.longitude] 
                        : null
                      }
                      setPosition={handleLocationSelect}
                    />
                  </MapContainer>
                </div>
                
                <div className="mt-2 text-sm text-gray-500 flex justify-between">
                  <span>
                    Selected: {formData.location.coordinates.latitude ? 
                      `${formData.location.coordinates.latitude.toFixed(4)}, ${formData.location.coordinates.longitude.toFixed(4)}` 
                      : 'No location selected'}
                  </span>
                  <span className="text-xs text-primary-600">Click map or search to set location</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Room Type *</label>
                  <select required value={formData.features.roomType} onChange={(e) => setFormData({ ...formData, features: { ...formData.features, roomType: e.target.value } })} className="input-field">
                    <option value="single">Single</option>
                    <option value="double">Double</option>
                    <option value="triple">Triple</option>
                    <option value="shared">Shared</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meals</label>
                  <select value={formData.features.meals} onChange={(e) => setFormData({ ...formData, features: { ...formData.features, meals: e.target.value } })} className="input-field">
                    <option value="none">No Meals</option>
                    <option value="breakfast">Breakfast Only</option>
                    <option value="halfBoard">Half Board</option>
                    <option value="fullBoard">Full Board</option>
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {[{ key: 'furnished', label: 'Furnished' }, { key: 'attachedBathroom', label: 'Attached Bathroom' }, { key: 'wifi', label: 'WiFi' }, { key: 'parking', label: 'Parking' }, { key: 'ac', label: 'Air Conditioning' }, { key: 'laundry', label: 'Laundry' }].map((feature) => (
                  <label key={feature.key} className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" checked={formData.features[feature.key]} onChange={(e) => setFormData({ ...formData, features: { ...formData.features, [feature.key]: e.target.checked } })} className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500" />
                    <span className="text-sm text-gray-700">{feature.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Capacity */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center"><FiUsers className="mr-2" /> Capacity</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Beds *</label>
                  <input type="number" required min="1" value={formData.capacity.totalBeds} onChange={(e) => setFormData({ ...formData, capacity: { ...formData.capacity, totalBeds: e.target.value } })} className="input-field" placeholder="4" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Available Beds *</label>
                  <input type="number" required min="0" value={formData.capacity.availableBeds} onChange={(e) => setFormData({ ...formData, capacity: { ...formData.capacity, availableBeds: e.target.value } })} className="input-field" placeholder="2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                  <select required value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} className="input-field">
                    <option value="male">Male Only</option>
                    <option value="female">Female Only</option>
                    <option value="any">Any</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name *</label>
                  <input type="text" required value={formData.contact.name} onChange={(e) => setFormData({ ...formData, contact: { ...formData.contact, name: e.target.value } })} className="input-field" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input type="tel" required value={formData.contact.phone} onChange={(e) => setFormData({ ...formData, contact: { ...formData.contact, phone: e.target.value } })} className="input-field" placeholder="0771234567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                  <input type="tel" value={formData.contact.whatsapp} onChange={(e) => setFormData({ ...formData, contact: { ...formData.contact, whatsapp: e.target.value } })} className="input-field" placeholder="0771234567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" value={formData.contact.email} onChange={(e) => setFormData({ ...formData, contact: { ...formData.contact, email: e.target.value } })} className="input-field" placeholder="contact@example.com" />
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center"><FiUpload className="mr-2" /> Images (Max 10)</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" id="image-upload" />
                <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                  <FiUpload className="text-4xl text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Click to upload images (Max 10)</span>
                </label>
              </div>
              {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {images.map((image, index) => (
                    <div key={index} className="relative">
                      <img src={URL.createObjectURL(image)} alt={`Preview ${index + 1}`} className="w-full h-32 object-cover rounded-lg" />
                      <button type="button" onClick={() => removeImage(index)} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600">
                        <FiX size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={loading} className="btn-primary flex-1">{loading ? 'Creating...' : 'Create Listing'}</button>
              <button type="button" onClick={() => navigate('/admin')} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddListing;