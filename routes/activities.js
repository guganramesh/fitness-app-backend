const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  addActivity,
  getActivities,
  deleteActivity,
} = require('../controllers/activityController');

// @route   POST api/activities
// @desc    Add activity record
// @access  Private
router.post('/', auth, addActivity);

// @route   GET api/activities
// @desc    Get user's activities
// @access  Private
router.get('/', auth, getActivities);

// @route   DELETE api/activities/:id
// @desc    Delete activity record
// @access  Private
router.delete('/:id', auth, deleteActivity);

module.exports = router;
