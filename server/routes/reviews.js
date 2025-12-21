const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
  reportReview,
  getReportedReviews
} = require('../controllers/reviewController');

// Public routes
router.get('/listing/:listingId', getReviews);

// Protected routes
router.use(protect);

router.post('/', createReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

// Admin only routes
router.put('/:id/report', authorize('admin'), reportReview);
router.get('/reported', authorize('admin'), getReportedReviews);

module.exports = router;
