const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addMeal, getMeals, deleteMeal } = require('../controllers/dietController');

// @route   POST api/diets
// @desc    Add diet entry
// @access  Private
router.post('/', auth, addMeal);

// @route   GET api/diets
// @desc    Get user's meals
// @access  Private
router.get('/', auth, getMeals);

// @route   DELETE api/diets/:id
// @desc    Delete meal entry
// @access  Private
router.delete('/:id', auth, deleteMeal);

module.exports = router;
