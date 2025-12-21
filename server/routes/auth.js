const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  toggleSavedListing, // <--- Added
  getSavedListings    // <--- Added
} = require('../controllers/authController');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

// --- ADDED ROUTES FOR SAVED ADS ---
router.put('/save-listing/:id', protect, toggleSavedListing);
router.get('/saved-listings', protect, getSavedListings);

module.exports = router;