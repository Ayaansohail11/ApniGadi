const express = require('express');
const User = require('../models/User');
const Listing = require('../models/Listing');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user favorites
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'favorites',
        populate: {
          path: 'createdBy',
          select: 'name email'
        }
      });

    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add to favorites
router.post('/:listingId', auth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.listingId);
    
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const user = await User.findById(req.user._id);
    
    if (user.favorites.includes(req.params.listingId)) {
      return res.status(400).json({ message: 'Already in favorites' });
    }

    user.favorites.push(req.params.listingId);
    await user.save();

    res.json({ message: 'Added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove from favorites
router.delete('/:listingId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.favorites = user.favorites.filter(
      fav => fav.toString() !== req.params.listingId
    );
    await user.save();

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;