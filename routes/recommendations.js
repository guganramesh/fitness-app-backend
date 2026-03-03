const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  generate,
  getHistory,
  deleteRecommendation,
} = require('../controllers/recommendationController');

// @route POST api/recommendations
// @desc  Generate AI recommendations
// @access Private
router.post('/', auth, generate);

// @route GET api/recommendations
// @desc  Get past recommendations
// @access Private
router.get('/', auth, getHistory);

// @route DELETE api/recommendations/:id
// @desc  Delete recommendation
// @access Private
router.delete('/:id', auth, deleteRecommendation);

module.exports = router;
