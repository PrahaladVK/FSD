const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    reps: { type: Number, required: true, min: 1 },
    // Bodyweight exercises have no load, so 0 is allowed.
    load: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Workout', workoutSchema);
