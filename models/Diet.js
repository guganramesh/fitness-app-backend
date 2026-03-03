const mongoose = require('mongoose');

const dietSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  meal: { type: String, required: true },
  calories: Number,
  items: [String],
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Diet', dietSchema);
