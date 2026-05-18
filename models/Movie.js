const mongoose = require('mongoose');

const castSchema = new mongoose.Schema({
  name: { type: String, required: true },
  character: String
}, { _id: false });

const crewSchema = new mongoose.Schema({
  job: String,
  names: [String]
}, { _id: false });

const movieSchema = new mongoose.Schema({
  movie_id: { type: Number, required: true, unique: true },
  title: { type: String, required: true, trim: true },
  year: Number,
  runtime: Number,
  list_price: { type: Number, default: 3.99 },
  summary: String,
  image_url: String,
  genres: [String],
  cast: [castSchema],
  crew: [crewSchema],
  views: { type: Number, default: 0 },
  opening_date: String,
  budget: Number,
  gross: Number
}, { timestamps: true });

movieSchema.index({ title: 'text', summary: 'text' });
movieSchema.index({ genres: 1 });

module.exports = mongoose.model('Movie', movieSchema);
