const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

const ALL_GENRES = [
  'Action','Adventure','Animation','Biography','Comedy','Crime',
  'Documentary','Drama','Family','Fantasy','Film-Noir','History',
  'Horror','Lifestyle','Musical','Mystery','News','Reality-TV',
  'Romance','Sci-Fi','Sport','Thriller','War','Western'
];

// List with optional search/filter
router.get('/', async (req, res, next) => {
  try {
    const { q, genre } = req.query;
    const filter = {};
    if (q) filter.title = { $regex: q, $options: 'i' };
    if (genre) filter.genres = genre;

    const movies = await Movie.find(filter).sort({ title: 1 }).limit(100);
    res.render('movies/index', { movies, q, genre, genres: ALL_GENRES });
  } catch (err) { next(err); }
});

// New form
router.get('/new', (req, res) => {
  res.render('movies/new', { genres: ALL_GENRES });
});

// Show
router.get('/:id', async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).render('error', { message: 'Movie not found' });
    res.render('movies/show', { movie });
  } catch (err) { next(err); }
});

// Edit form
router.get('/:id/edit', async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).render('error', { message: 'Movie not found' });
    res.render('movies/edit', { movie, genres: ALL_GENRES });
  } catch (err) { next(err); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const { title, year, runtime, list_price, summary, genres, cast_names, cast_chars, director } = req.body;

    const lastMovie = await Movie.findOne().sort({ movie_id: -1 });
    const movie_id = lastMovie ? lastMovie.movie_id + 1 : 1;

    const castArr = [];
    const names = Array.isArray(cast_names) ? cast_names : [cast_names].filter(Boolean);
    const chars = Array.isArray(cast_chars) ? cast_chars : [cast_chars].filter(Boolean);
    names.forEach((name, i) => {
      if (name.trim()) castArr.push({ name: name.trim(), character: (chars[i] || '').trim() });
    });

    const crew = [];
    if (director && director.trim()) crew.push({ job: 'Director', names: [director.trim()] });

    const genresArr = Array.isArray(genres) ? genres : (genres ? [genres] : []);

    const movie = new Movie({ movie_id, title, year, runtime, list_price, summary, genres: genresArr, cast: castArr, crew });
    await movie.save();
    res.redirect(`/movies/${movie._id}`);
  } catch (err) { next(err); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const { title, year, runtime, list_price, summary, genres, cast_names, cast_chars, director } = req.body;

    const castArr = [];
    const names = Array.isArray(cast_names) ? cast_names : [cast_names].filter(Boolean);
    const chars = Array.isArray(cast_chars) ? cast_chars : [cast_chars].filter(Boolean);
    names.forEach((name, i) => {
      if (name.trim()) castArr.push({ name: name.trim(), character: (chars[i] || '').trim() });
    });

    const crew = [];
    if (director && director.trim()) crew.push({ job: 'Director', names: [director.trim()] });

    const genresArr = Array.isArray(genres) ? genres : (genres ? [genres] : []);

    await Movie.findByIdAndUpdate(req.params.id, {
      title, year, runtime, list_price, summary,
      genres: genresArr, cast: castArr, crew
    });
    res.redirect(`/movies/${req.params.id}`);
  } catch (err) { next(err); }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect('/movies');
  } catch (err) { next(err); }
});

module.exports = router;
