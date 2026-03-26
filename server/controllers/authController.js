const User = require('../models/User');
const { sendOtpEmail } = require('../config/email');
// Ensure Listing model is registered if populated
// const Listing = require('../models/Listing');

// Generate a 6-digit OTP
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, university, studentId } = req.body;

    // Check if user already exists (verified)
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({
        status: 'error',
        message: 'User with this email already exists'
      });
    }

    const otp = generateOtp();
    const otpExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    if (existingUser && !existingUser.isVerified) {
      // Re-send OTP for unverified account
      existingUser.otpCode = otp;
      existingUser.otpExpire = otpExpire;
      await existingUser.save({ validateBeforeSave: false });
    } else {
      // Create new unverified user
      await User.create({
        name,
        email,
        password,
        phone,
        university,
        studentId,
        isVerified: false,
        otpCode: otp,
        otpExpire,
      });
    }

    await sendOtpEmail(email, otp, name || existingUser?.name);

    res.status(201).json({
      status: 'success',
      message: 'OTP sent to your email. Please verify to complete registration.',
      data: { email }
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Verify email OTP
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and OTP are required'
      });
    }

    const user = await User.findOne({ email }).select('+otpCode +otpExpire');

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'No registration found for this email'
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        status: 'error',
        message: 'Email already verified'
      });
    }

    if (!user.otpCode || user.otpCode !== otp) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid OTP'
      });
    }

    if (user.otpExpire < new Date()) {
      return res.status(400).json({
        status: 'error',
        message: 'OTP has expired. Please register again to get a new OTP.'
      });
    }

    // Mark verified and clear OTP
    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpire = undefined;
    await user.save({ validateBeforeSave: false });

    const token = user.generateAuthToken();

    res.status(200).json({
      status: 'success',
      message: 'Email verified successfully!',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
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
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password'
      });
    }

    // Find user and include password
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials'
      });
    }

    // Block unverified accounts
    if (!user.isVerified) {
      return res.status(403).json({
        status: 'error',
        message: 'Please verify your email before logging in.',
        requiresVerification: true,
        email: user.email
      });
    }

    // Generate token
    const token = user.generateAuthToken();

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar
        },
        token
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
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      status: 'success',
      data: {
        user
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
 * @desc    Update user profile
 * @route   PUT /api/auth/profile
 * @access  Private
 */
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, university, studentId } = req.body;

    const fieldsToUpdate = {};
    if (name) fieldsToUpdate.name = name;
    if (phone) fieldsToUpdate.phone = phone;
    if (university) fieldsToUpdate.university = university;
    if (studentId) fieldsToUpdate.studentId = studentId;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      fieldsToUpdate,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully',
      data: {
        user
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
 * @desc    Change password
 * @route   PUT /api/auth/change-password
 * @access  Private
 */
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide current and new password'
      });
    }

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');

    // Check current password
    const isPasswordCorrect = await user.comparePassword(currentPassword);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        status: 'error',
        message: 'Current password is incorrect'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Password changed successfully'
    });

  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Toggle saved listing (Save/Unsave) - ADDED THIS
 * @route   PUT /api/auth/save-listing/:id
 * @access  Private
 */
exports.toggleSavedListing = async (req, res) => {
  try {
    const listingId = req.params.id;
    const user = await User.findById(req.user.id);

    // Check if listing is already saved
    // We convert ObjectId to string for safe comparison
    const isSaved = user.savedListings.some(id => id.toString() === listingId);

    if (isSaved) {
      // Remove from saved
      user.savedListings = user.savedListings.filter(id => id.toString() !== listingId);
      await user.save();
      return res.status(200).json({ 
        status: 'success', 
        message: 'Removed from saved ads', 
        data: { isSaved: false } 
      });
    } else {
      // Add to saved
      user.savedListings.push(listingId);
      await user.save();
      return res.status(200).json({ 
        status: 'success', 
        message: 'Ad saved successfully', 
        data: { isSaved: true } 
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * @desc    Get user's saved listings - ADDED THIS
 * @route   GET /api/auth/saved-listings
 * @access  Private
 */
exports.getSavedListings = async (req, res) => {
  try {
    // Populate the savedListings array with actual listing data
    const user = await User.findById(req.user.id).populate({
      path: 'savedListings',
      select: 'title rent location images views' // Only get fields needed for the profile card
    });

    res.status(200).json({
      status: 'success',
      results: user.savedListings.length,
      data: {
        listings: user.savedListings
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};