const Diet = require('../models/Diet');

exports.addMeal = async (req, res) => {
  try {
    const meal = new Diet({
      user: req.user.id,
      ...req.body,
    });
    await meal.save();
    res.json(meal);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getMeals = async (req, res) => {
  try {
    const meals = await Diet.find({ user: req.user.id }).sort({ date: -1 });
    res.json(meals);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteMeal = async (req, res) => {
  try {
    const meal = await Diet.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!meal) {
      return res.status(404).json({ msg: 'Meal not found' });
    }
    res.json({ msg: 'Meal deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
