const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'teacher', 'admin'],
    default: 'student'
  },
  coinBalance: {
    type: Number,
    default: 100 // Starting coins
  },
  streakCount: {
    type: Number,
    default: 1 // Starting streak
  },
  lastActiveDate: {
    type: Date,
    default: Date.now
  },
  badges: {
    type: [String],
    default: ['Novice Learner']
  },
  learningTimeline: {
    // Array of metrics containing topic details: { topicId, title, readCount, flaggedAsDifficult, revisionCount }
    type: Array,
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);
