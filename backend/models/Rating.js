const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  storeId: {
    type: String,
    required: true
  },
  userId: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  }
}, {
  timestamps: true
});

// Compound index to ensure one rating per user per store
ratingSchema.index({ storeId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model('Rating', ratingSchema);
