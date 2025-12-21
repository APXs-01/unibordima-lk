const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    required: [true, 'Please provide a comment'],
    maxlength: [500, 'Comment cannot exceed 500 characters']
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  reported: {
    type: Boolean,
    default: false
  },
  reportReason: String,
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Compound index to ensure one review per user per listing
reviewSchema.index({ listing: 1, user: 1 }, { unique: true });

// Update listing rating after saving review
reviewSchema.post('save', async function() {
  const Listing = mongoose.model('Listing');
  const listing = await Listing.findById(this.listing);
  if (listing) {
    await listing.updateRating();
  }
});

// Update listing rating after deleting review
reviewSchema.post('remove', async function() {
  const Listing = mongoose.model('Listing');
  const listing = await Listing.findById(this.listing);
  if (listing) {
    await listing.updateRating();
  }
});

// Static method to get average rating for a listing
reviewSchema.statics.getAverageRating = async function(listingId) {
  const stats = await this.aggregate([
    { $match: { listing: listingId, isDeleted: false } },
    { 
      $group: { 
        _id: '$listing',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 }
      } 
    }
  ]);

  return stats.length > 0 ? stats[0] : { avgRating: 0, count: 0 };
};

module.exports = mongoose.model('Review', reviewSchema);
