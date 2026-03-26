const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  register,
  verifyOtp,
  login,
  getMe,
  updateProfile,
  changePassword,
  toggleSavedListing,
  getSavedListings
} = require('../controllers/authController');

// Public routes
router.post('/register', register);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

// --- ADDED ROUTES FOR SAVED ADS ---
router.put('/save-listing/:id', protect, toggleSavedListing);
router.get('/saved-listings', protect, getSavedListings);

module.exports = router;