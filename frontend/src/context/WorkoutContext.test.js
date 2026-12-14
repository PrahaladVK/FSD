import { workoutsReducer } from './WorkoutContext';

const a = { _id: '1', title: 'Squat' };
const b = { _id: '2', title: 'Row' };

test('sets, adds to the front and deletes workouts', () => {
  let state = workoutsReducer({ workouts: null }, { type: 'SET_WORKOUTS', payload: [a] });
  expect(state.workouts).toEqual([a]);

  state = workoutsReducer(state, { type: 'CREATE_WORKOUT', payload: b });
  expect(state.workouts).toEqual([b, a]);

  state = workoutsReducer(state, { type: 'DELETE_WORKOUT', payload: a });
  expect(state.workouts).toEqual([b]);
});

test('ignores unknown actions', () => {
  const state = { workouts: [a] };
  expect(workoutsReducer(state, { type: 'NOPE' })).toBe(state);
});
