const Review = require('../models/Review');
const Listing = require('../models/Listing');

/**
 * @desc    Get reviews for a listing
 * @route   GET /api/reviews/listing/:listingId
 * @access  Public
 */
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      listing: req.params.listingId,
      isDeleted: false
    })
      .populate('user', 'name avatar')
      .sort('-createdAt');

    res.status(200).json({
      status: 'success',
      results: reviews.length,
      data: {
        reviews
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Create new review
 * @route   POST /api/reviews
 * @access  Private
 */
exports.createReview = async (req, res) => {
  try {
    const { listing, rating, comment } = req.body;

    // Check if listing exists
    const listingExists = await Listing.findById(listing);
    if (!listingExists) {
      return res.status(404).json({
        status: 'error',
        message: 'Listing not found'
      });
    }

    // Check if user already reviewed this listing
    const existingReview = await Review.findOne({
      listing,
      user: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already reviewed this listing'
      });
    }

    // Create review
    const review = await Review.create({
      listing,
      user: req.user.id,
      rating,
      comment
    });

    // Populate user data
    await review.populate('user', 'name avatar');

    res.status(201).json({
      status: 'success',
      message: 'Review created successfully',
      data: {
        review
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Update review
 * @route   PUT /api/reviews/:id
 * @access  Private (Review owner)
 */
exports.updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Check if user owns the review
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this review'
      });
    }

    const { rating, comment } = req.body;

    review = await Review.findByIdAndUpdate(
      req.params.id,
      { rating, comment },
      { new: true, runValidators: true }
    ).populate('user', 'name avatar');

    // Update listing rating
    const listing = await Listing.findById(review.listing);
    await listing.updateRating();

    res.status(200).json({
      status: 'success',
      message: 'Review updated successfully',
      data: {
        review
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Delete review
 * @route   DELETE /api/reviews/:id
 * @access  Private (Admin or Review owner)
 */
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    // Check authorization
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this review'
      });
    }

    // Soft delete
    review.isDeleted = true;
    await review.save();

    // Update listing rating
    const listing = await Listing.findById(review.listing);
    await listing.updateRating();

    res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Report review (Admin)
 * @route   PUT /api/reviews/:id/report
 * @access  Private (Admin)
 */
exports.reportReview = async (req, res) => {
  try {
    const { reportReason } = req.body;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { reported: true, reportReason },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Review reported successfully',
      data: {
        review
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Get all reported reviews (Admin)
 * @route   GET /api/reviews/reported
 * @access  Private (Admin)
 */
exports.getReportedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reported: true })
      .populate('user', 'name email')
      .populate('listing', 'title')
      .sort('-createdAt');

    res.status(200).json({
      status: 'success',
      results: reviews.length,
      data: {
        reviews
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};
