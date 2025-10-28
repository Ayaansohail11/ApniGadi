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

// No mock listings - only user-submitted listings will show

// Get all listings with filters
router.get('/', (req, res) => {
  try {
    const db = readDB();
    const userListings = db.listings || [];
    let filteredListings = [...userListings];
    
    // Apply filters
    const { vehicleType, brand, minPrice, maxPrice, minMileage, maxMileage, sort, page = 1, limit = 6 } = req.query;
    
    if (vehicleType) {
      filteredListings = filteredListings.filter(listing => 
        listing.vehicleType.toLowerCase() === vehicleType.toLowerCase()
      );
    }
    
    if (brand) {
      filteredListings = filteredListings.filter(listing => 
        listing.brand.toLowerCase().includes(brand.toLowerCase()) ||
        listing.title.toLowerCase().includes(brand.toLowerCase())
      );
    }
    
    if (minPrice) {
      filteredListings = filteredListings.filter(listing => listing.price >= parseInt(minPrice));
    }
    
    if (maxPrice) {
      filteredListings = filteredListings.filter(listing => listing.price <= parseInt(maxPrice));
    }
    
    if (minMileage) {
      filteredListings = filteredListings.filter(listing => listing.mileage >= parseInt(minMileage));
    }
    
    if (maxMileage) {
      filteredListings = filteredListings.filter(listing => listing.mileage <= parseInt(maxMileage));
    }
    
    // Sort listings
    if (sort === 'price-low') {
      filteredListings.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filteredListings.sort((a, b) => b.price - a.price);
    } else if (sort === 'mileage-low') {
      filteredListings.sort((a, b) => a.mileage - b.mileage);
    } else if (sort === 'year-new') {
      filteredListings.sort((a, b) => b.year - a.year);
    }
    
    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const paginatedListings = filteredListings.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredListings.length / limitNum);
    
    res.json({
      listings: paginatedListings,
      totalPages,
      currentPage: pageNum,
      totalListings: filteredListings.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get hot deals
router.get('/hot/deals', (req, res) => {
  try {
    const db = readDB();
    const userListings = db.listings || [];
    const hotDeals = userListings.filter(listing => listing.isHotDeal);
    res.json(hotDeals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single listing
router.get('/:id', (req, res) => {
  try {
    const db = readDB();
    const userListings = db.listings || [];
    const listing = userListings.find(listing => listing._id === req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;