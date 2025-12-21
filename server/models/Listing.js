const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  rent: {
    amount: {
      type: Number,
      required: [true, 'Please provide rent amount'],
      min: [0, 'Rent cannot be negative']
    },
    currency: {
      type: String,
      default: 'LKR'
    },
    period: {
      type: String,
      enum: ['monthly', 'weekly', 'daily'],
      default: 'monthly'
    }
  },
  location: {
    address: {
      type: String,
      required: [true, 'Please provide an address']
    },
    city: {
      type: String,
      required: [true, 'Please provide a city']
    },
    district: String,
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'Please provide latitude'],
        min: -90,
        max: 90
      },
      longitude: {
        type: Number,
        required: [true, 'Please provide longitude'],
        min: -180,
        max: 180
      }
    },
    nearbyUniversity: {
      name: String,
      distance: Number // in kilometers
    }
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    publicId: String,
    caption: String
  }],
  features: {
    roomType: {
      type: String,
      enum: ['single', 'double', 'triple', 'shared'],
      required: true
    },
    furnished: {
      type: Boolean,
      default: false
    },
    attachedBathroom: {
      type: Boolean,
      default: false
    },
    wifi: {
      type: Boolean,
      default: false
    },
    parking: {
      type: Boolean,
      default: false
    },
    meals: {
      type: String,
      enum: ['none', 'breakfast', 'halfBoard', 'fullBoard'],
      default: 'none'
    },
    ac: {
      type: Boolean,
      default: false
    },
    laundry: {
      type: Boolean,
      default: false
    }
  },
  rules: {
    petsAllowed: {
      type: Boolean,
      default: false
    },
    smokingAllowed: {
      type: Boolean,
      default: false
    },
    guestPolicy: String,
    quietHours: String,
    other: [String]
  },
  capacity: {
    totalBeds: {
      type: Number,
      required: true,
      min: 1
    },
    availableBeds: {
      type: Number,
      required: true,
      min: 0
    }
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'any'],
    required: true
  },
  contact: {
    name: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true,
      match: [/^[0-9]{10}$/, 'Please provide a valid phone number']
    },
    whatsapp: String,
    email: String
  },
  status: {
    type: String,
    enum: ['available', 'rented', 'maintenance', 'inactive'],
    default: 'available'
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for geospatial queries
listingSchema.index({ 'location.coordinates': '2dsphere' });

// Index for search and filtering
listingSchema.index({ city: 1, status: 1, 'rent.amount': 1 });
listingSchema.index({ title: 'text', description: 'text' });

// Virtual for calculating occupancy rate
listingSchema.virtual('occupancyRate').get(function() {
  if (this.capacity.totalBeds === 0) return 0;
  return ((this.capacity.totalBeds - this.capacity.availableBeds) / this.capacity.totalBeds) * 100;
});

// Update averageRating when called
listingSchema.methods.updateRating = async function() {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { listing: this._id } },
    { 
      $group: { 
        _id: '$listing',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 }
      } 
    }
  ]);

  if (stats.length > 0) {
    this.averageRating = stats[0].avgRating;
    this.totalReviews = stats[0].count;
  } else {
    this.averageRating = 0;
    this.totalReviews = 0;
  }

  await this.save();
};

// Increment views
listingSchema.methods.incrementViews = async function() {
  this.views += 1;
  await this.save();
};

module.exports = mongoose.model('Listing', listingSchema);
