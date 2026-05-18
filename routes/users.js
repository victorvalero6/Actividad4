const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Movie = require('../models/Movie');

// List
router.get('/', async (req, res, next) => {
  try {
    const { q } = req.query;
    const filter = q ? { $or: [
      { username: { $regex: q, $options: 'i' } },
      { full_name: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } }
    ]} : {};
    const users = await User.find(filter).sort({ username: 1 }).limit(100);
    res.render('users/index', { users, q });
  } catch (err) { next(err); }
});

// New form
router.get('/new', (req, res) => {
  res.render('users/new');
});

// Show with watch history
router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).render('error', { message: 'User not found' });
    const movies = await Movie.find({}, 'movie_id title genres').sort({ title: 1 }).limit(200);
    res.render('users/show', { user, movies });
  } catch (err) { next(err); }
});

// Edit form
router.get('/:id/edit', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).render('error', { message: 'User not found' });
    res.render('users/edit', { user });
  } catch (err) { next(err); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const { username, email, full_name, country, gender, age } = req.body;
    const lastUser = await User.findOne().sort({ cust_id: -1 });
    const cust_id = lastUser ? lastUser.cust_id + 1 : 2000000;

    const user = new User({ cust_id, username, email, full_name, country, gender, age });
    await user.save();
    res.redirect(`/users/${user._id}`);
  } catch (err) { next(err); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const { username, email, full_name, country, gender, age } = req.body;
    await User.findByIdAndUpdate(req.params.id, { username, email, full_name, country, gender, age });
    res.redirect(`/users/${req.params.id}`);
  } catch (err) { next(err); }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/users');
  } catch (err) { next(err); }
});

// Add watch entry (embedded subdocument)
router.post('/:id/watches', async (req, res, next) => {
  try {
    const { movie_id, rating, device } = req.body;
    const movie = await Movie.findOne({ movie_id: Number(movie_id) });
    if (!movie) return res.status(404).render('error', { message: 'Movie not found' });

    await User.findByIdAndUpdate(req.params.id, {
      $push: {
        watchHistory: {
          $each: [{ movie_id: movie.movie_id, movie_title: movie.title, rating: Number(rating), device }],
          $slice: -50
        }
      }
    });
    res.redirect(`/users/${req.params.id}`);
  } catch (err) { next(err); }
});

// Remove watch entry
router.delete('/:id/watches/:movie_id', async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      $pull: { watchHistory: { movie_id: Number(req.params.movie_id) } }
    });
    res.redirect(`/users/${req.params.id}`);
  } catch (err) { next(err); }
});

module.exports = router;
