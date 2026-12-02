# Simple MERN Tasks: Full-Stack Deployment (Lab 17.2)

A tiny MERN task app (forked from [jmsv/simple-mern](https://github.com/jmsv/simple-mern)) deployed on **Render**:

- **Frontend (Static Site):** _add your Render static site URL here_
- **Backend (Web Service):** _add your Render web service URL here_ (try `/api/health` and `/api/tasks`)

The data lives in **MongoDB Atlas**.

## What I changed so it could deploy

| Problem in the starter | Fix |
|---|---|
| The database was hardcoded to `mongodb://localhost` | `src/db.js` now reads `MONGODB_URI` from the environment (`dotenv`) |
| The frontend and backend run on different Render URLs, so the browser blocked requests (CORS) | Added the `cors` middleware in `index.js` (`CLIENT_URL` sets the allowed site) |
| React called `/api/tasks` with no server address | `client/src/api.js` reads `REACT_APP_API_URL`, and every fetch uses it |
| `npm start` used `nodemon`, which isn't installed in production | `start` is now `node index.js`, and `dev` is `nodemon index.js` |
| Old `react-scripts` 2 and `mongoose` 5 don't build or run well on new Node | Upgraded to `react-scripts` 5 and `mongoose` 8, and removed `body-parser` (now `express.json()`) |

## Run it locally

```bash
# backend (root folder)
npm install
cp .env.example .env    # then add your Atlas connection string
npm run dev             # http://localhost:5000

# frontend (second terminal)
cd client
npm install
npm start               # http://localhost:3000 (uses the proxy to reach the backend)
```

## Deploy on Render

**Backend: Web Service**
- Root directory: _(leave blank)_
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `MONGODB_URI` = Atlas connection string, `CLIENT_URL` = the static site URL

**Frontend: Static Site**
- Root directory: `client`
- Build command: `npm install && npm run build`
- Publish directory: `build`
- Environment variable: `REACT_APP_API_URL` = the backend URL (no slash at the end)

## API

| Method | Route | What it does |
|---|---|---|
| GET | `/api/health` | Checks the server is up |
| GET | `/api/tasks` | Lists all tasks |
| POST | `/api/tasks/add` | Creates a task `{ "title": "..." }` |
| POST | `/api/tasks/update/:id` | Marks done or not done `{ "done": true }` |
| DELETE | `/api/tasks/delete/:id` | Deletes a task |
