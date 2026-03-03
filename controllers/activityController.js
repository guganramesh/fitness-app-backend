const Activity = require('../models/Activity');

exports.addActivity = async (req, res) => {
  try {
    const activity = new Activity({
      user: req.user.id,
      ...req.body,
    });
    await activity.save();
    res.json(activity);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id }).sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!activity) {
      return res.status(404).json({ msg: 'Activity not found' });
    }
    res.json({ msg: 'Activity deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
