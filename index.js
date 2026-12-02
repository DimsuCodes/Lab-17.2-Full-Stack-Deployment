require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

const routeTasks = require('./src/routes/tasks');

// Allow the React Static Site (a different URL on Render) to call this API
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Quick check that the server is alive
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/tasks', routeTasks, (req, res) => res.sendStatus(401));

// If the React build is here too, serve it (handy for running everything locally)
app.use(express.static(path.join(__dirname, 'client/build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`listening on ${port}`));
