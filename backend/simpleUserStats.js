const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, 'database.json');

const readDB = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { users: [], favorites: [], listings: [] };
  }
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Get user statistics
router.get('/stats', (req, res) => {
  try {
    const db = readDB();
    const userListings = db.listings || [];
    const userFavorites = db.favorites || [];
    
    res.json({
      totalListings: userListings.length,
      totalFavorites: userFavorites.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user profile
router.get('/profile', (req, res) => {
  try {
    const db = readDB();
    const profile = db.userProfile || {};
    
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put('/profile', (req, res) => {
  try {
    console.log('Profile update request:', req.body);
    const { name, phone, city, state } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    
    const db = readDB();
    
    // In a real app, you'd get user ID from JWT token
    // For now, we'll update the first user or create a profile
    if (!db.userProfile) {
      db.userProfile = {};
    }
    
    db.userProfile = {
      ...db.userProfile,
      name: name || '',
      phone: phone || '',
      city: city || '',
      state: state || '',
      updatedAt: new Date().toISOString()
    };
    
    writeDB(db);
    console.log('Profile updated successfully:', db.userProfile);
    
    res.json({
      message: 'Profile updated successfully',
      profile: db.userProfile
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;