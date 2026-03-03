const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getProfile, updateProfile } = require('../controllers/userController');

// @route   GET api/users/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, getProfile);

// @route   PUT api/users/me
// @desc    Update profile/health data
// @access  Private
router.put('/me', auth, updateProfile);

module.exports = router;
