const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'ApniGadi API is running!' });
});

// Use simple auth instead of MongoDB routes
app.use('/api/auth', require('./simpleAuth'));
app.use('/api/favorites', require('./simpleFavorites'));
app.use('/api/listings', require('./simpleListings'));
app.use('/api/submit-listing', require('./simpleListingSubmit'));
app.use('/api/user', require('./simpleUserStats'));

// Using simple file-based database
console.log('Using simple file-based database');

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 API available at http://localhost:${PORT}`);
});