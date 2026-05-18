const mongoose = require('mongoose');

const watchEntrySchema = new mongoose.Schema({
  movie_id: { type: Number, required: true },
  movie_title: { type: String, required: true },
  watched_at: { type: Date, default: Date.now },
  rating: { type: Number, min: 1, max: 5 },
  device: { type: String, enum: ['mac', 'pc', 'mobile', 'tablet', 'tv'], default: 'pc' }
}, { _id: false });

const userSchema = new mongoose.Schema({
  cust_id: { type: Number, required: true, unique: true },
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true },
  full_name: String,
  country: String,
  gender: { type: String, enum: ['M', 'F', 'Other'] },
  age: { type: Number, min: 13, max: 120 },
  watchHistory: { type: [watchEntrySchema], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
