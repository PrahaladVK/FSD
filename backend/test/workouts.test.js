const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const Workout = require('../models/workoutModel');

let mongo;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(() => Workout.deleteMany({}));

const api = () => request(app);

test('creates a workout and lists it', async () => {
  const res = await api().post('/api/workouts').send({ title: 'Bench Press', load: 80, reps: 10 });
  assert.equal(res.status, 201);
  assert.equal(res.body.title, 'Bench Press');

  const list = await api().get('/api/workouts');
  assert.equal(list.status, 200);
  assert.deepEqual(
    list.body.map((w) => w.title),
    ['Bench Press'],
  );
});

test('a load of 0 is allowed', async () => {
  const res = await api().post('/api/workouts').send({ title: 'Push-ups', load: 0, reps: 20 });
  assert.equal(res.status, 201);
  assert.equal(res.body.load, 0);
});

test('lists the missing fields', async () => {
  const res = await api().post('/api/workouts').send({ title: '  ', reps: 5 });
  assert.equal(res.status, 400);
  assert.deepEqual(res.body.emptyFields, ['title', 'load']);
});

test('rejects negative numbers', async () => {
  const res = await api().post('/api/workouts').send({ title: 'Squat', load: -5, reps: 5 });
  assert.equal(res.status, 400);
});

test('update returns the updated workout and validates it', async () => {
  const { body: w } = await api().post('/api/workouts').send({ title: 'Squat', load: 100, reps: 5 });

  const ok = await api().patch(`/api/workouts/${w._id}`).send({ reps: 8 });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.reps, 8);

  const bad = await api().patch(`/api/workouts/${w._id}`).send({ reps: 'lots' });
  assert.equal(bad.status, 400);

  const stored = await Workout.findById(w._id);
  assert.equal(stored.reps, 8);
});

test('update cannot change the id', async () => {
  const { body: w } = await api().post('/api/workouts').send({ title: 'Row', load: 40, reps: 12 });
  const otherId = new mongoose.Types.ObjectId().toString();
  const res = await api().patch(`/api/workouts/${w._id}`).send({ _id: otherId, title: 'Barbell Row' });
  assert.equal(res.status, 200);
  assert.equal(res.body._id, w._id);
  assert.equal(res.body.title, 'Barbell Row');
});

test('unknown or invalid ids give 404', async () => {
  const missing = new mongoose.Types.ObjectId().toString();
  for (const id of [missing, 'not-an-id']) {
    assert.equal((await api().get(`/api/workouts/${id}`)).status, 404);
    assert.equal((await api().delete(`/api/workouts/${id}`)).status, 404);
    assert.equal((await api().patch(`/api/workouts/${id}`).send({ reps: 3 })).status, 404);
  }
});

test('deletes a workout', async () => {
  const { body: w } = await api().post('/api/workouts').send({ title: 'Deadlift', load: 120, reps: 3 });
  assert.equal((await api().delete(`/api/workouts/${w._id}`)).status, 200);
  assert.equal((await api().get(`/api/workouts/${w._id}`)).status, 404);
});
