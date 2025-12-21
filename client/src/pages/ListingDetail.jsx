import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiMapPin, FiCheck, FiChevronLeft, FiChevronRight, 
  FiNavigation, FiPhone, FiMessageCircle, FiX, 
  FiEye, FiShare2, FiHeart, FiCopy 
} from 'react-icons/fi';
import { listingsAPI, authAPI } from '../utils/api'; // Import authAPI to check status if needed
import { toast } from 'react-toastify';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Save & Share states
  const [isSaved, setIsSaved] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareMenuRef = useRef(null);
  
  // Lightbox state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Phone Reveal State
  const [showPhone, setShowPhone] = useState(false);

  // Ref to prevent double-fetching in React Strict Mode
  const dataFetchedRef = useRef(false);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    
    fetchListing();
    checkIfSaved(); // Check if this ad is already in the user's saved list

    // Close share menu when clicking outside
    const handleClickOutside = (event) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target)) {
        setShowShareMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await listingsAPI.getOne(id);
      setListing(response.data.data.listing);
    } catch (error) {
      toast.error('Failed to load listing details');
    } finally {
      setLoading(false);
    }
  };

  // Check if the current user has already saved this listing
  const checkIfSaved = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // We fetch the user's saved listings to see if this ID is there
        const response = await listingsAPI.getSaved();
        const savedList = response.data.data.listings;
        // Check if current listing ID exists in the saved array
        const isAlreadySaved = savedList.some(ad => ad._id === id);
        setIsSaved(isAlreadySaved);
      } catch (error) {
        console.log("Error checking saved status", error);
      }
    }
  };

  // --- SHARE FUNCTIONALITY ---
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
    setShowShareMenu(false);
  };

  const handleWhatsAppShare = () => {
    const text = `Check out this boarding place: ${listing.title}`;
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)} ${encodeURIComponent(url)}`, '_blank');
    setShowShareMenu(false);
  };

  // --- SAVE AD FUNCTIONALITY (CONNECTED TO BACKEND) ---
  const handleSave = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.info('Please log in to save this ad');
      navigate('/login');
      return;
    }

    try {
      // Call the API to actually save to database
      const response = await listingsAPI.toggleSave(id);
      
      // Update the heart icon based on backend response
      if (response.data && response.data.data) {
        setIsSaved(response.data.data.isSaved);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to update saved ads');
    }
  };

  // Helper to mask phone number
  const getMaskedPhone = (phone) => {
    if (!phone) return '';
    return phone.slice(0, 4) + 'XXXXXX';
  };

  // Helper to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) + ' ' + 
           date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  // Lightbox Navigation Handlers
  const openLightbox = (index) => { setLightboxIndex(index); setIsLightboxOpen(true); };
  const closeLightbox = () => { setIsLightboxOpen(false); };
  const nextLightboxImage = (e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1)); };
  const prevLightboxImage = (e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1)); };

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="spinner"></div></div>;
  if (!listing) return <div className="min-h-screen flex items-center justify-center"><p className="text-xl text-gray-600">Listing not found</p></div>;

  const images = listing.images || [];
  const remainingPhotos = images.length > 5 ? images.length - 5 : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Section */}
        <div className="mb-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{listing.title}</h1>
          
          {/* Metadata Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between text-gray-500 text-sm border-b pb-4 relative">
            <div className="flex flex-wrap items-center gap-4 mb-3 md:mb-0">
              <span>Posted on {formatDate(listing.createdAt)}, {listing.location?.city}</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 text-gray-700 font-medium">
                <FiEye size={18} className="text-green-600" />
                <span>{listing.views || 0} views</span>
              </div>
              
              {/* Share Dropdown */}
              <div className="relative" ref={shareMenuRef}>
                <button 
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-1 hover:text-primary-600 transition-colors"
                >
                  <FiShare2 size={18} />
                  <span>Share</span>
                </button>

                {/* Dropdown Menu */}
                {showShareMenu && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
                    <button 
                      onClick={handleCopyLink}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 text-gray-700 transition-colors"
                    >
                      <FiCopy className="text-gray-500" /> Copy Link
                    </button>
                    <button 
                      onClick={handleWhatsAppShare}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 text-gray-700 border-t border-gray-50 transition-colors"
                    >
                      <FiMessageCircle className="text-green-500" /> WhatsApp
                    </button>
                  </div>
                )}
              </div>
              
              {/* Save Ad Button */}
              <button 
                onClick={handleSave}
                className={`flex items-center gap-1 transition-colors ${isSaved ? 'text-red-500 font-medium' : 'hover:text-red-500 text-gray-500'}`}
              >
                <FiHeart size={18} className={isSaved ? 'fill-current text-red-500' : ''} />
                <span>{isSaved ? 'Saved' : 'Save ad'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-2xl overflow-hidden h-[400px] md:h-[500px] mb-8">
          <div className="md:row-span-2 relative group cursor-pointer" onClick={() => openLightbox(0)}>
            {images[0] ? <img src={images[0].url} alt={listing.title} className="w-full h-full object-cover hover:opacity-95 transition-opacity" /> : <div className="w-full h-full bg-gray-200 flex items-center justify-center">No Image</div>}
            <div className={`absolute top-4 left-4 px-3 py-1 rounded-md text-sm font-bold uppercase tracking-wider ${listing.status === 'available' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
              {listing.status}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 hidden md:grid">
            {images.slice(1, 5).map((image, index) => (
              <div key={image._id || index} className="relative group cursor-pointer h-full" onClick={() => openLightbox(index + 1)}>
                <img src={image.url} alt={`${listing.title} - ${index + 2}`} className="w-full h-full object-cover hover:opacity-95 transition-opacity" />
                {index === 3 && remainingPhotos > 0 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-xl hover:bg-black/60 transition-colors">+{remainingPhotos} photos</div>}
              </div>
            ))}
            {images.length < 5 && [...Array(5 - images.length)].map((_, idx) => <div key={`empty-${idx}`} className="bg-gray-100"></div>)}
          </div>
          <div className="md:hidden absolute bottom-4 right-4">
             <button onClick={() => openLightbox(0)} className="bg-white px-4 py-2 rounded-lg shadow-md text-sm font-semibold">See all {images.length} photos</button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column: Details */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Price & Description */}
            <div>
              <div className="flex items-end gap-2 mb-6">
                <span className="text-3xl font-bold text-primary-600">LKR {listing.rent?.amount.toLocaleString()}</span>
                <span className="text-gray-500 mb-1">/month</span>
              </div>

              <h2 className="text-2xl font-bold mb-4 text-gray-900">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line bg-gray-50 p-4 rounded-xl border border-gray-100">
                {listing.description}
              </p>
            </div>

            {/* Features Grid */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Features & Amenities</h2>
              <div className="grid grid-cols-2 gap-y-3 gap-x-8">
                <div className="flex items-center text-gray-700"><FiCheck className="text-primary-500 mr-2" /><span className="text-gray-500 w-24">Room Type:</span> <span className="font-medium capitalize">{listing.features?.roomType}</span></div>
                <div className="flex items-center text-gray-700"><FiCheck className="text-primary-500 mr-2" /><span className="text-gray-500 w-24">Gender:</span> <span className="font-medium capitalize">{listing.gender}</span></div>
                <div className="flex items-center text-gray-700"><FiCheck className={`mr-2 ${listing.features?.wifi ? 'text-primary-500' : 'text-gray-300'}`} /> <span className={listing.features?.wifi ? 'font-medium' : 'text-gray-400'}>WiFi Available</span></div>
                <div className="flex items-center text-gray-700"><FiCheck className={`mr-2 ${listing.features?.ac ? 'text-primary-500' : 'text-gray-300'}`} /> <span className={listing.features?.ac ? 'font-medium' : 'text-gray-400'}>Air Conditioning</span></div>
                <div className="flex items-center text-gray-700"><FiCheck className={`mr-2 ${listing.features?.furnished ? 'text-primary-500' : 'text-gray-300'}`} /> <span className={listing.features?.furnished ? 'font-medium' : 'text-gray-400'}>Furnished</span></div>
                <div className="flex items-center text-gray-700"><FiCheck className={`mr-2 ${listing.features?.parking ? 'text-primary-500' : 'text-gray-300'}`} /> <span className={listing.features?.parking ? 'font-medium' : 'text-gray-400'}>Parking</span></div>
              </div>
            </div>

            {/* Location Map */}
            <div id="map-section">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Location</h2>
              <div className="h-80 w-full rounded-xl overflow-hidden border border-gray-200 z-0 relative mb-4">
                {listing.location?.coordinates?.latitude && (
                  <MapContainer center={[listing.location.coordinates.latitude, listing.location.coordinates.longitude]} zoom={15} style={{ height: '100%', width: '100%' }}>
                    <TileLayer attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker position={[listing.location.coordinates.latitude, listing.location.coordinates.longitude]}>
                      <Popup>{listing.title} <br /> {listing.location.city}</Popup>
                    </Marker>
                  </MapContainer>
                )}
              </div>
              {listing.location?.coordinates?.latitude && (
                <div className="flex justify-end">
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${listing.location.coordinates.latitude},${listing.location.coordinates.longitude}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold">
                    <FiNavigation /> Get Directions on Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Card */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-8">
              <h3 className="text-xl font-bold mb-6 text-gray-900">Contact Owner</h3>
              
              <div className="space-y-6 mb-8">
                {/* Contact Name */}
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                    <FiCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Contact Name</p>
                    <p className="font-semibold text-gray-900 capitalize">{listing.contact?.name}</p>
                  </div>
                </div>

                {/* Click to Reveal Phone Number */}
                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => setShowPhone(!showPhone)}
                >
                  <div className="bg-blue-50 p-3 rounded-full text-blue-600 group-hover:bg-blue-100 transition-colors">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="font-bold text-lg text-gray-900">
                      {showPhone ? listing.contact?.phone : getMaskedPhone(listing.contact?.phone)}
                    </p>
                    {!showPhone && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        Click to show phone number
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/94${listing.contact?.phone}?text=Hi, I'm interested in your boarding place: ${listing.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition-colors shadow-sm"
                >
                  <FiMessageCircle size={20} />
                  Chat on WhatsApp
                </a>
                
                <a
                  href={showPhone ? `tel:${listing.contact?.phone}` : '#'}
                  onClick={(e) => {
                    if (!showPhone) {
                      e.preventDefault();
                      setShowPhone(true);
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white border-2 border-primary-600 text-primary-600 hover:bg-primary-50 py-3 rounded-lg font-bold transition-colors"
                >
                  <FiPhone size={20} />
                  {showPhone ? 'Call Now' : 'Show Number'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={closeLightbox}>
          <button className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full" onClick={closeLightbox}><FiX size={32} /></button>
          <button className="absolute left-4 text-white p-2 hover:bg-white/10 rounded-full" onClick={prevLightboxImage}><FiChevronLeft size={48} /></button>
          <img src={images[lightboxIndex].url} alt={`Fullscreen view ${lightboxIndex + 1}`} className="max-h-[90vh] max-w-[90vw] object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-4 text-white p-2 hover:bg-white/10 rounded-full" onClick={nextLightboxImage}><FiChevronRight size={48} /></button>
          <div className="absolute bottom-4 text-white font-semibold">{lightboxIndex + 1} / {images.length}</div>
        </div>
      )}
    </div>
  );
};

export default ListingDetail;