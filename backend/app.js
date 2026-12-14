const express = require('express');
const cors = require('cors');
const workoutRoutes = require('./routes/workouts');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/workouts', workoutRoutes);

// Anything a route throws (a database error, for example) ends up here.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

module.exports = app;
