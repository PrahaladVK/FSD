const mongoose = require('mongoose');
const Workout = require('../models/workoutModel');

const FIELDS = ['title', 'load', 'reps'];

const notFound = (res) => res.status(404).json({ error: 'No such workout' });

// Only the workout's own fields, so a request can't set _id or timestamps.
const pickFields = (body) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

// A field counts as missing when it's absent or blank; 0 is a real value.
const isMissing = (value) => value === undefined || value === null || String(value).trim() === '';

// GET all workouts, newest first
const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({}).sort({ createdAt: -1 });
  res.status(200).json(workouts);
};

// GET a single workout
const getWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);

  const workout = await Workout.findById(id);
  if (!workout) return notFound(res);

  res.status(200).json(workout);
};

// CREATE a new workout
const createWorkout = async (req, res) => {
  const emptyFields = FIELDS.filter((f) => isMissing(req.body[f]));
  if (emptyFields.length > 0) {
    return res.status(400).json({ error: 'Please fill in all fields', emptyFields });
  }

  try {
    const workout = await Workout.create(pickFields(req.body));
    res.status(201).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE a workout
const deleteWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);

  const workout = await Workout.findByIdAndDelete(id);
  if (!workout) return notFound(res);

  res.status(200).json(workout);
};

// UPDATE a workout and return the updated version
const updateWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return notFound(res);

  try {
    const workout = await Workout.findByIdAndUpdate(id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!workout) return notFound(res);

    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getWorkouts,
  getWorkout,
  createWorkout,
  deleteWorkout,
  updateWorkout,
};
