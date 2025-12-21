const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { multipleUpload } = require('../middleware/upload');
const {
  getListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  getNearbyListings,
  getListingStats
} = require('../controllers/listingController');

// Public routes
router.get('/', getListings);
router.get('/nearby', getNearbyListings);
router.get('/:id', getListing);

// Protected routes (Admin only)
router.use(protect);
router.use(authorize('admin'));

router.post('/', multipleUpload, createListing);
router.put('/:id', multipleUpload, updateListing);
router.delete('/:id', deleteListing);
router.get('/stats/all', getListingStats);

module.exports = router;
