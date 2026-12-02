require('dotenv').config(); // loads MONGODB_URI from the .env file (Render sets it for us in production)
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']); // helps Node find the Atlas cluster (same fix we used in class)
const mongoose = require('mongoose');

// Use the Atlas connection string from the environment instead of a local database
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err.message));

module.exports = mongoose;
