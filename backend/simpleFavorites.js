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
    return { users: [], favorites: [] };
  }
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Get user favorites
router.get('/', (req, res) => {
  try {
    const db = readDB();
    const userFavorites = db.favorites || [];
    const userListings = db.listings || [];
    
    // Get actual listing data for favorited items
    const favoriteListings = userListings.filter(listing => 
      userFavorites.includes(listing._id)
    );
    
    res.json(favoriteListings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add to favorites
router.post('/:listingId', (req, res) => {
  try {
    const db = readDB();
    if (!db.favorites) db.favorites = [];
    
    const listingId = req.params.listingId;
    if (!db.favorites.includes(listingId)) {
      db.favorites.push(listingId);
      writeDB(db);
    }
    
    res.json({ message: 'Added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove from favorites
router.delete('/:listingId', (req, res) => {
  try {
    const db = readDB();
    if (!db.favorites) db.favorites = [];
    
    db.favorites = db.favorites.filter(id => id !== req.params.listingId);
    writeDB(db);
    
    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;