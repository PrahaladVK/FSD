import { useEffect, useState } from 'react';
import { useWorkoutsContext } from './hooks/useWorkoutsContext';
import './App.css';

// components
import WorkoutDetails from './components/WorkoutDetails';
import WorkoutForm from './components/WorkoutForm';

function App() {
  const { workouts, dispatch } = useWorkoutsContext();
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await fetch('/api/workouts');
        const json = await response.json();
        if (!response.ok) throw new Error(json.error || 'Could not load workouts');
        dispatch({ type: 'SET_WORKOUTS', payload: json });
      } catch (err) {
        console.error(err);
        setLoadError('Could not load workouts. Is the backend running?');
      }
    };

    fetchWorkouts();
  }, [dispatch]);

  let list;
  if (loadError) list = <p className="error-message">{loadError}</p>;
  else if (!workouts) list = <p>Loading…</p>;
  else if (workouts.length === 0) list = <p>No workouts yet. Add one!</p>;
  else list = workouts.map((workout) => <WorkoutDetails workout={workout} key={workout._id} />);

  return (
    <div className="App">
      <header>
        <h1>Workout Tracker</h1>
      </header>
      <div className="container">
        <div className="workouts">{list}</div>
        <WorkoutForm />
      </div>
    </div>
  );
}

export default App;
