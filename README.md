# FSD

My Full Stack Development assignments. Each assignment is on its own branch:

| Branch                                           | What it is                                                    |
| ------------------------------------------------ | ------------------------------------------------------------- |
| [`assignment-01`](../../tree/assignment-01)      | Log files left over from the first lab                        |
| [`assignment-02`](../../tree/assignment-02)      | A portfolio page in plain HTML and CSS                        |
| [`assignment-03`](../../tree/assignment-03)      | A registration form with JavaScript validation                |
| [`assignment-04`](../../tree/assignment-04)      | PHP login and sign-up pages backed by MySQL                   |
| `assignment-05,06,07` (this branch, the default) | A workout tracker built with MongoDB, Express, React and Node |

## Workout tracker

You can add a workout (exercise, load in kg and reps), see your workouts newest first, and delete them.

![Home page](screenshots/home.png)

- `backend/`: an Express API on MongoDB through Mongoose. `app.js` sets up the routes, and `server.js` connects to the database and starts listening.
- `frontend/`: a React app (Create React App). Workouts are kept in a React context, and `src/setupProxy.js` forwards `/api` requests to the backend during development.

### Running it

You need Node 18 or newer and a MongoDB database (a free MongoDB Atlas cluster works).

Create `backend/.env`:

```
PORT=4000
MONGO_URI=mongodb+srv://<username>:<password>@<your-cluster>.mongodb.net/workouts
```

Then, in two terminals:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm start
```

The app opens at http://localhost:3000.

### API

| Method | Path                | What it does                            |
| ------ | ------------------- | --------------------------------------- |
| GET    | `/api/workouts`     | All workouts, newest first              |
| GET    | `/api/workouts/:id` | One workout                             |
| POST   | `/api/workouts`     | Add a workout: `{ title, load, reps }`  |
| PATCH  | `/api/workouts/:id` | Change any of `title`, `load` or `reps` |
| DELETE | `/api/workouts/:id` | Delete a workout                        |

Load can be 0 (for bodyweight exercises); reps must be at least 1.

### Tests

```bash
cd backend && npm test     # API tests against a temporary in-memory MongoDB
cd frontend && npm test    # React tests
```

CI runs both, builds the frontend and checks formatting with Prettier on every push to this branch.

## License

MIT, see [LICENSE](LICENSE).
