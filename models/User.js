const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // health data
  height: Number, // cm
  weight: Number, // kg
  age: Number,
  goals: String,

  // computed fields
  bmi: Number,

  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
