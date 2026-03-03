const Recommendation = require('../models/Recommendation');
const User = require('../models/User');
const Activity = require('../models/Activity');
const Diet = require('../models/Diet');
const { getRecommendations } = require('../utils/recommendationEngine');

const buildFallbackRecommendation = () => ({
  workoutPlan: { week: 1, monday: { exercise: 'Walk', duration: 20 } },
  dietPlan: { dailyCalories: 2000, meals: [] },
});

exports.generate = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const [activities, meals] = await Promise.all([
      Activity.find({ user: req.user.id }).sort({ date: -1 }).limit(10),
      Diet.find({ user: req.user.id }).sort({ date: -1 }).limit(10),
    ]);

    let recommendation;
    try {
      recommendation = await getRecommendations(user, activities, meals);
    } catch (innerErr) {
      console.error('Recommendation generation failed:', innerErr?.message || innerErr);
      recommendation = buildFallbackRecommendation();
    }

    if (!recommendation || !recommendation.workoutPlan || !recommendation.dietPlan) {
      recommendation = buildFallbackRecommendation();
    }

    const record = new Recommendation({
      user: req.user.id,
      workoutPlan: recommendation.workoutPlan,
      dietPlan: recommendation.dietPlan,
    });
    await record.save();
    res.json(record);
  } catch (err) {
    console.error('generate error:', err);
    res.status(500).send('Server error');
  }
};

exports.getHistory = async (req, res) => {
  try {
    const recs = await Recommendation.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(recs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteRecommendation = async (req, res) => {
  try {
    const rec = await Recommendation.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!rec) {
      return res.status(404).json({ msg: 'Recommendation not found' });
    }
    res.json({ msg: 'Recommendation deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
