require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const User = require('./models/User');

const TMDB = 'https://image.tmdb.org/t/p/w500';

const MOVIES = [
  {
    movie_id: 1, title: '127 Hours', year: 2010, runtime: 94,
    list_price: 3.99, views: 1840,
    image_url: `${TMDB}/gK5ATYTS1LDQOSEh77p9R0jlJRD.jpg`,
    summary: 'A mountain climber becomes trapped under a boulder while canyoneering in Utah and must engineer his own rescue.',
    genres: ['Drama', 'Adventure', 'Biography'],
    cast: [{ name: 'James Franco', character: 'Aron Ralston' }, { name: 'Amber Tamblyn', character: 'Kristi' }],
    crew: [{ job: 'Director', names: ['Danny Boyle'] }],
    opening_date: '2010-11-05', budget: 15000000, gross: 60738797
  },
  {
    movie_id: 2, title: 'Inception', year: 2010, runtime: 148,
    list_price: 4.99, views: 9230,
    image_url: `${TMDB}/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg`,
    summary: 'A thief who steals corporate secrets through use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    cast: [{ name: 'Leonardo DiCaprio', character: 'Cobb' }, { name: 'Joseph Gordon-Levitt', character: 'Arthur' }, { name: 'Elliot Page', character: 'Ariadne' }],
    crew: [{ job: 'Director', names: ['Christopher Nolan'] }],
    opening_date: '2010-07-16', budget: 160000000, gross: 836836967
  },
  {
    movie_id: 3, title: 'The Dark Knight', year: 2008, runtime: 152,
    list_price: 4.99, views: 11200,
    image_url: `${TMDB}/qJ2tW6WMUDux911r6m7haRef0WH.jpg`,
    summary: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    genres: ['Action', 'Crime', 'Drama'],
    cast: [{ name: 'Christian Bale', character: 'Bruce Wayne' }, { name: 'Heath Ledger', character: 'Joker' }, { name: 'Aaron Eckhart', character: 'Harvey Dent' }],
    crew: [{ job: 'Director', names: ['Christopher Nolan'] }],
    opening_date: '2008-07-18', budget: 185000000, gross: 1004934033
  },
  {
    movie_id: 4, title: 'Interstellar', year: 2014, runtime: 169,
    list_price: 4.99, views: 8760,
    image_url: `${TMDB}/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`,
    summary: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    cast: [{ name: 'Matthew McConaughey', character: 'Cooper' }, { name: 'Anne Hathaway', character: 'Brand' }, { name: 'Jessica Chastain', character: 'Murph' }],
    crew: [{ job: 'Director', names: ['Christopher Nolan'] }],
    opening_date: '2014-11-07', budget: 165000000, gross: 773437209
  },
  {
    movie_id: 5, title: 'Parasite', year: 2019, runtime: 132,
    list_price: 3.99, views: 6540,
    image_url: `${TMDB}/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg`,
    summary: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    genres: ['Comedy', 'Drama', 'Thriller'],
    cast: [{ name: 'Song Kang-ho', character: 'Ki-taek' }, { name: 'Lee Sun-kyun', character: 'Park Dong-ik' }],
    crew: [{ job: 'Director', names: ['Bong Joon-ho'] }],
    opening_date: '2019-05-30', budget: 11400000, gross: 263100000
  },
  {
    movie_id: 6, title: 'Get Out', year: 2017, runtime: 104,
    list_price: 3.99, views: 4320,
    image_url: `${TMDB}/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg`,
    summary: "A young African-American visits his white girlfriend's parents for the weekend, where his gripping fear soon makes him realize their family is not what they seem.",
    genres: ['Horror', 'Mystery', 'Thriller'],
    cast: [{ name: 'Daniel Kaluuya', character: 'Chris Washington' }, { name: 'Allison Williams', character: 'Rose Armitage' }],
    crew: [{ job: 'Director', names: ['Jordan Peele'] }],
    opening_date: '2017-02-24', budget: 4500000, gross: 255407614
  },
  {
    movie_id: 7, title: 'La La Land', year: 2016, runtime: 128,
    list_price: 3.99, views: 5120,
    image_url: `${TMDB}/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg`,
    summary: 'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.',
    genres: ['Comedy', 'Drama', 'Musical', 'Romance'],
    cast: [{ name: 'Ryan Gosling', character: 'Sebastian' }, { name: 'Emma Stone', character: 'Mia' }],
    crew: [{ job: 'Director', names: ['Damien Chazelle'] }],
    opening_date: '2016-12-09', budget: 30000000, gross: 446092357
  },
  {
    movie_id: 8, title: 'Mad Max: Fury Road', year: 2015, runtime: 120,
    list_price: 3.99, views: 7880,
    image_url: `${TMDB}/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg`,
    summary: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners.',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    cast: [{ name: 'Tom Hardy', character: 'Max Rockatansky' }, { name: 'Charlize Theron', character: 'Furiosa' }],
    crew: [{ job: 'Director', names: ['George Miller'] }],
    opening_date: '2015-05-15', budget: 150000000, gross: 375209605
  },
  {
    movie_id: 9, title: 'Whiplash', year: 2014, runtime: 106,
    list_price: 3.99, views: 3980,
    image_url: `${TMDB}/7fn624j5lj3xTme2SgiLCeuedmO.jpg`,
    summary: "A promising young drummer enrolls at a cut-throat music conservatory where his talent is pushed to the brink by an eccentric instructor.",
    genres: ['Drama', 'Musical'],
    cast: [{ name: 'Miles Teller', character: 'Andrew' }, { name: 'J.K. Simmons', character: 'Fletcher' }],
    crew: [{ job: 'Director', names: ['Damien Chazelle'] }],
    opening_date: '2014-10-10', budget: 3300000, gross: 49017451
  },
  {
    movie_id: 10, title: 'The Revenant', year: 2015, runtime: 156,
    list_price: 4.99, views: 5670,
    image_url: `${TMDB}/ji3ecJphATlVgWNY0B0RVXZizdf.jpg`,
    summary: 'A frontiersman on a fur trading expedition fights for survival after being mauled by a bear and left for dead by members of his own hunting team.',
    genres: ['Action', 'Adventure', 'Drama', 'Western'],
    cast: [{ name: 'Leonardo DiCaprio', character: 'Hugh Glass' }, { name: 'Tom Hardy', character: 'John Fitzgerald' }],
    crew: [{ job: 'Director', names: ['Alejandro G. Iñárritu'] }],
    opening_date: '2015-12-25', budget: 135000000, gross: 532950503
  },
  {
    movie_id: 11, title: 'Coco', year: 2017, runtime: 105,
    list_price: 3.99, views: 4200,
    image_url: `${TMDB}/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg`,
    summary: 'Aspiring musician Miguel, confronted with his family\'s ban on music, enters the Land of the Dead to find his great-great-grandfather.',
    genres: ['Animation', 'Adventure', 'Comedy', 'Family', 'Fantasy', 'Musical'],
    cast: [{ name: 'Anthony Gonzalez', character: 'Miguel' }, { name: 'Gael García Bernal', character: 'Héctor' }],
    crew: [{ job: 'Director', names: ['Lee Unkrich', 'Adrian Molina'] }],
    opening_date: '2017-11-22', budget: 175000000, gross: 807082196
  },
  {
    movie_id: 12, title: 'Knives Out', year: 2019, runtime: 130,
    list_price: 3.99, views: 4890,
    image_url: `${TMDB}/pThyQovXQrw2m0s9x82twj48Jq4.jpg`,
    summary: 'A detective investigates the death of a patriarch of an eccentric, combative family.',
    genres: ['Comedy', 'Crime', 'Drama', 'Mystery', 'Thriller'],
    cast: [{ name: 'Daniel Craig', character: 'Benoit Blanc' }, { name: 'Ana de Armas', character: 'Marta Cabrera' }, { name: 'Chris Evans', character: 'Ransom Drysdale' }],
    crew: [{ job: 'Director', names: ['Rian Johnson'] }],
    opening_date: '2019-11-27', budget: 40000000, gross: 311350621
  },
  {
    movie_id: 13, title: 'The Witch', year: 2015, runtime: 92,
    list_price: 3.99, views: 2340,
    image_url: `${TMDB}/zap5FbvOXKq6tGSuuqKZwbJm4mq.jpg`,
    summary: 'A family in 1630s New England is torn apart by the forces of witchcraft, black magic, and possession.',
    genres: ['Drama', 'Horror', 'Mystery'],
    cast: [{ name: 'Anya Taylor-Joy', character: 'Thomasin' }, { name: 'Ralph Ineson', character: 'William' }],
    crew: [{ job: 'Director', names: ['Robert Eggers'] }],
    opening_date: '2015-09-11', budget: 3500000, gross: 40100000
  },
  {
    movie_id: 14, title: 'Spider-Man: Into the Spider-Verse', year: 2018, runtime: 117,
    list_price: 3.99, views: 6120,
    image_url: `${TMDB}/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg`,
    summary: 'Teen Miles Morales becomes Spider-Man of his reality, crossing his path with five counterparts from other dimensions.',
    genres: ['Animation', 'Action', 'Adventure', 'Comedy', 'Family', 'Sci-Fi'],
    cast: [{ name: 'Shameik Moore', character: 'Miles Morales' }, { name: 'Hailee Steinfeld', character: 'Gwen Stacy' }],
    crew: [{ job: 'Director', names: ['Bob Persichetti', 'Peter Ramsey', 'Rodney Rothman'] }],
    opening_date: '2018-12-14', budget: 90000000, gross: 384330588
  },
  {
    movie_id: 15, title: 'Everything Everywhere All at Once', year: 2022, runtime: 139,
    list_price: 4.99, views: 7200,
    image_url: `${TMDB}/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg`,
    summary: 'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save the multiverse by exploring other universes.',
    genres: ['Action', 'Adventure', 'Comedy', 'Fantasy', 'Sci-Fi'],
    cast: [{ name: 'Michelle Yeoh', character: 'Evelyn Wang' }, { name: 'Ke Huy Quan', character: 'Waymond Wang' }, { name: 'Jamie Lee Curtis', character: 'Deirdre Beaubeirdre' }],
    crew: [{ job: 'Director', names: ['Daniel Kwan', 'Daniel Scheinert'] }],
    opening_date: '2022-03-25', budget: 14300000, gross: 69000000
  },
  {
    movie_id: 16, title: 'The Grand Budapest Hotel', year: 2014, runtime: 99,
    list_price: 3.99, views: 3760,
    image_url: `${TMDB}/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg`,
    summary: 'The adventures of Gustave H, a legendary concierge at a famous European hotel between the wars, and Zero Moustafa, the lobby boy who becomes his trusted friend.',
    genres: ['Adventure', 'Comedy', 'Crime'],
    cast: [{ name: 'Ralph Fiennes', character: 'M. Gustave' }, { name: 'Tony Revolori', character: 'Zero' }],
    crew: [{ job: 'Director', names: ['Wes Anderson'] }],
    opening_date: '2014-02-06', budget: 25000000, gross: 174800000
  },
  {
    movie_id: 17, title: 'Dune', year: 2021, runtime: 155,
    list_price: 4.99, views: 8100,
    image_url: `${TMDB}/lr3cYa2ynE4iRSsM3F3hkTRLcOS.jpg`,
    summary: 'Feature adaptation of Frank Herbert\'s science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset in the galaxy.',
    genres: ['Action', 'Adventure', 'Drama', 'Sci-Fi'],
    cast: [{ name: 'Timothée Chalamet', character: 'Paul Atreides' }, { name: 'Rebecca Ferguson', character: 'Lady Jessica' }, { name: 'Zendaya', character: 'Chani' }],
    crew: [{ job: 'Director', names: ['Denis Villeneuve'] }],
    opening_date: '2021-10-22', budget: 165000000, gross: 401780471
  },
  {
    movie_id: 18, title: 'Roma', year: 2018, runtime: 135,
    list_price: 2.99, views: 2180,
    image_url: `${TMDB}/aGy2T8NA5Z2rFleHWziTRFTJIKR.jpg`,
    summary: 'A year in the life of a middle-class family\'s housekeeper in Mexico City in the early 1970s.',
    genres: ['Drama'],
    cast: [{ name: 'Yalitza Aparicio', character: 'Cleo' }, { name: 'Marina de Tavira', character: 'Sofia' }],
    crew: [{ job: 'Director', names: ['Alfonso Cuarón'] }],
    opening_date: '2018-11-21', budget: 15000000, gross: 5400000
  },
  {
    movie_id: 19, title: 'Midsommar', year: 2019, runtime: 148,
    list_price: 3.99, views: 2760,
    image_url: `${TMDB}/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg`,
    summary: 'A couple travels to Sweden to visit a rural hometown\'s fabled midsummer festival. What begins as an idyllic retreat quickly devolves into an increasingly violent and bizarre competition.',
    genres: ['Drama', 'Horror', 'Mystery', 'Thriller'],
    cast: [{ name: 'Florence Pugh', character: 'Dani' }, { name: 'Jack Reynor', character: 'Christian' }],
    crew: [{ job: 'Director', names: ['Ari Aster'] }],
    opening_date: '2019-07-03', budget: 9000000, gross: 29200000
  },
  {
    movie_id: 20, title: 'Soul', year: 2020, runtime: 101,
    list_price: 3.99, views: 4450,
    image_url: `${TMDB}/hm58n7x96iKoKt6fxfvVFJwMzNO.jpg`,
    summary: 'A musician who has lost his passion for music is transported out of his body and must find his way back with the help of an infant soul learning about herself.',
    genres: ['Animation', 'Adventure', 'Comedy', 'Drama', 'Family', 'Fantasy', 'Musical'],
    cast: [{ name: 'Jamie Foxx', character: 'Joe Gardner' }, { name: 'Tina Fey', character: '22' }],
    crew: [{ job: 'Director', names: ['Pete Docter'] }],
    opening_date: '2020-12-25', budget: 150000000, gross: 120983596
  },
  {
    movie_id: 21, title: 'Arrival', year: 2016, runtime: 116,
    list_price: 3.99, views: 5300,
    image_url: `${TMDB}/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg`,
    summary: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.',
    genres: ['Drama', 'Mystery', 'Sci-Fi', 'Thriller'],
    cast: [{ name: 'Amy Adams', character: 'Louise Banks' }, { name: 'Jeremy Renner', character: 'Ian Donnelly' }],
    crew: [{ job: 'Director', names: ['Denis Villeneuve'] }],
    opening_date: '2016-11-11', budget: 47000000, gross: 203388186
  },
  {
    movie_id: 22, title: 'The Social Network', year: 2010, runtime: 120,
    list_price: 3.99, views: 4800,
    image_url: `${TMDB}/n0ybibhJtQ5icDqTp8eRytcIHso.jpg`,
    summary: 'As Harvard student Mark Zuckerberg creates the social networking site that would become known as Facebook, he is sued by the twins who claimed he stole their idea.',
    genres: ['Biography', 'Drama'],
    cast: [{ name: 'Jesse Eisenberg', character: 'Mark Zuckerberg' }, { name: 'Andrew Garfield', character: 'Eduardo Saverin' }, { name: 'Justin Timberlake', character: 'Sean Parker' }],
    crew: [{ job: 'Director', names: ['David Fincher'] }],
    opening_date: '2010-10-01', budget: 40000000, gross: 224920315
  }
];

const USERS = [
  { cust_id: 1001, username: 'cinephile_mx', email: 'cinephile@example.com', full_name: 'Carlos Mendoza', country: 'Mexico', gender: 'M', age: 28 },
  { cust_id: 1002, username: 'moviebuff_anna', email: 'anna.k@example.com', full_name: 'Anna Kovacs', country: 'Hungary', gender: 'F', age: 34 },
  { cust_id: 1003, username: 'sci_fi_lover', email: 'scifi@example.com', full_name: 'Kenji Tanaka', country: 'Japan', gender: 'M', age: 22 },
  { cust_id: 1004, username: 'drama_queen99', email: 'dq99@example.com', full_name: 'Sofia Reyes', country: 'Spain', gender: 'F', age: 31 },
  { cust_id: 1005, username: 'action_hero', email: 'action@example.com', full_name: 'Marcus Williams', country: 'USA', gender: 'M', age: 25 },
  { cust_id: 1006, username: 'indie_watcher', email: 'indie@example.com', full_name: 'Priya Sharma', country: 'India', gender: 'F', age: 29 },
  { cust_id: 1007, username: 'horror_fan77', email: 'horror@example.com', full_name: 'Jake Turner', country: 'UK', gender: 'M', age: 27 },
  { cust_id: 1008, username: 'animation_geek', email: 'anims@example.com', full_name: 'Yuki Yamamoto', country: 'Japan', gender: 'F', age: 19 },
  { cust_id: 1009, username: 'classic_film', email: 'classic@example.com', full_name: 'Bernard Leclerc', country: 'France', gender: 'M', age: 45 },
  { cust_id: 1010, username: 'weekend_viewer', email: 'weekend@example.com', full_name: 'Maria Santos', country: 'Brazil', gender: 'F', age: 38 },
  { cust_id: 1011, username: 'nolan_fan', email: 'nolan@example.com', full_name: 'Alex Chen', country: 'Canada', gender: 'M', age: 26 },
  { cust_id: 1012, username: 'film_critic_pro', email: 'critic@example.com', full_name: 'Emma Thompson', country: 'UK', gender: 'F', age: 41 },
  { cust_id: 1013, username: 'blockbuster_fan', email: 'block@example.com', full_name: 'Omar Al-Hassan', country: 'UAE', gender: 'M', age: 33 },
  { cust_id: 1014, username: 'arthouse_lover', email: 'arthouse@example.com', full_name: 'Chiara Rossi', country: 'Italy', gender: 'F', age: 36 },
  { cust_id: 1015, username: 'binge_watcher', email: 'binge@example.com', full_name: 'Lucas Oliveira', country: 'Brazil', gender: 'M', age: 24 }
];

const WATCH_POOL = [
  { movie_id: 1, movie_title: '127 Hours' },
  { movie_id: 2, movie_title: 'Inception' },
  { movie_id: 3, movie_title: 'The Dark Knight' },
  { movie_id: 4, movie_title: 'Interstellar' },
  { movie_id: 5, movie_title: 'Parasite' },
  { movie_id: 6, movie_title: 'Get Out' },
  { movie_id: 7, movie_title: 'La La Land' },
  { movie_id: 8, movie_title: 'Mad Max: Fury Road' },
  { movie_id: 9, movie_title: 'Whiplash' },
  { movie_id: 10, movie_title: 'The Revenant' },
  { movie_id: 11, movie_title: 'Coco' },
  { movie_id: 12, movie_title: 'Knives Out' },
  { movie_id: 14, movie_title: 'Spider-Man: Into the Spider-Verse' },
  { movie_id: 15, movie_title: 'Everything Everywhere All at Once' },
  { movie_id: 17, movie_title: 'Dune' },
  { movie_id: 20, movie_title: 'Soul' },
  { movie_id: 21, movie_title: 'Arrival' },
  { movie_id: 22, movie_title: 'The Social Network' }
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomWatches(count) {
  const devices = ['pc', 'mac', 'mobile', 'tablet', 'tv'];
  const pool = [...WATCH_POOL].sort(() => Math.random() - 0.5).slice(0, count);
  return pool.map(m => ({
    ...m,
    watched_at: new Date(Date.now() - randomInt(1, 365) * 86400000),
    rating: randomInt(1, 5),
    device: devices[randomInt(0, devices.length - 1)]
  }));
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Movie.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    await Movie.insertMany(MOVIES);
    console.log(`Inserted ${MOVIES.length} movies`);

    const usersWithHistory = USERS.map(u => ({
      ...u,
      watchHistory: randomWatches(randomInt(2, 8))
    }));
    await User.insertMany(usersWithHistory);
    console.log(`Inserted ${USERS.length} users with watch history`);

    console.log('Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
