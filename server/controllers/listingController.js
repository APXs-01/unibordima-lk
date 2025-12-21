const Listing = require('../models/Listing');
const { uploadMultipleImages, deleteImage } = require('../config/cloudinary');

/**
 * @desc    Get all listings with filters and pagination
 * @route   GET /api/listings
 * @access  Public
 */
exports.getListings = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      city,
      minRent,
      maxRent,
      roomType,
      gender,
      status = 'available',
      furnished,
      wifi,
      parking,
      sort = '-createdAt'
    } = req.query;

    // Build query
    const query = {};

    if (city) query['location.city'] = new RegExp(city, 'i');
    if (status) query.status = status;
    if (roomType) query['features.roomType'] = roomType;
    if (gender) query.gender = gender;
    
    if (minRent || maxRent) {
      query['rent.amount'] = {};
      if (minRent) query['rent.amount'].$gte = Number(minRent);
      if (maxRent) query['rent.amount'].$lte = Number(maxRent);
    }

    if (furnished !== undefined) query['features.furnished'] = furnished === 'true';
    if (wifi !== undefined) query['features.wifi'] = wifi === 'true';
    if (parking !== undefined) query['features.parking'] = parking === 'true';

    // Execute query with pagination
    const skip = (page - 1) * limit;
    
    const listings = await Listing.find(query)
      .populate('addedBy', 'name email')
      .sort(sort)
      .limit(Number(limit))
      .skip(skip);

    const total = await Listing.countDocuments(query);

    res.status(200).json({
      status: 'success',
      results: listings.length,
      data: {
        listings,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / limit)
        }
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
 * @desc    Get single listing by ID
 * @route   GET /api/listings/:id
 * @access  Public
 */
exports.getListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('addedBy', 'name email phone');

    if (!listing) {
      return res.status(404).json({
        status: 'error',
        message: 'Listing not found'
      });
    }

    // Increment views
    await listing.incrementViews();

    res.status(200).json({
      status: 'success',
      data: {
        listing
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
 * @desc    Create new listing
 * @route   POST /api/listings
 * @access  Private (Admin)
 */
exports.createListing = async (req, res) => {
  try {
    // --- START OF FIX ---
    let listingData = req.body;

    // 1. Check if 'data' exists (this comes from FormData on the frontend)
    // If it exists, parse the JSON string back into an object
    if (req.body.data) {
      try {
        listingData = JSON.parse(req.body.data);
      } catch (error) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid data format. JSON parsing failed.'
        });
      }
    }

    // 2. Add the user ID to the data
    listingData.addedBy = req.user.id;
    // --- END OF FIX ---

    // Handle image uploads if files are present
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(file => 
        uploadMultipleImages([file.path], 'unibordima/listings')
      );
      const uploadResults = await Promise.all(uploadPromises);
      
      listingData.images = uploadResults.flat().map(result => ({
        url: result.url,
        publicId: result.publicId
      }));
    }

    const listing = await Listing.create(listingData);

    res.status(201).json({
      status: 'success',
      message: 'Listing created successfully',
      data: {
        listing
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
 * @desc    Update listing
 * @route   PUT /api/listings/:id
 * @access  Private (Admin)
 */
exports.updateListing = async (req, res) => {
  try {
    let listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        status: 'error',
        message: 'Listing not found'
      });
    }

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(file => 
        uploadMultipleImages([file.path], 'unibordima/listings')
      );
      const uploadResults = await Promise.all(uploadPromises);
      
      const newImages = uploadResults.flat().map(result => ({
        url: result.url,
        publicId: result.publicId
      }));

      // Append new images to existing ones
      req.body.images = [...listing.images, ...newImages];
    }

    listing = await Listing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      status: 'success',
      message: 'Listing updated successfully',
      data: {
        listing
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
 * @desc    Delete listing
 * @route   DELETE /api/listings/:id
 * @access  Private (Admin)
 */
exports.deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        status: 'error',
        message: 'Listing not found'
      });
    }

    // Delete images from Cloudinary
    if (listing.images && listing.images.length > 0) {
      const deletePromises = listing.images.map(image => 
        deleteImage(image.publicId)
      );
      await Promise.all(deletePromises);
    }

    await listing.remove();

    res.status(200).json({
      status: 'success',
      message: 'Listing deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Search listings by location (geospatial)
 * @route   GET /api/listings/nearby
 * @access  Public
 */
exports.getNearbyListings = async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 5000 } = req.query; // maxDistance in meters

    if (!latitude || !longitude) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide latitude and longitude'
      });
    }

    const listings = await Listing.find({
      'location.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [Number(longitude), Number(latitude)]
          },
          $maxDistance: Number(maxDistance)
        }
      },
      status: 'available'
    }).limit(20);

    res.status(200).json({
      status: 'success',
      results: listings.length,
      data: {
        listings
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
 * @desc    Get listing statistics (Admin)
 * @route   GET /api/listings/stats
 * @access  Private (Admin)
 */
exports.getListingStats = async (req, res) => {
  try {
    const stats = await Listing.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          avgRent: { $avg: '$rent.amount' },
          avgRating: { $avg: '$averageRating' }
        }
      }
    ]);

    const totalListings = await Listing.countDocuments();
    const totalViews = await Listing.aggregate([
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        totalListings,
        totalViews: totalViews[0]?.totalViews || 0,
        byStatus: stats
      }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};