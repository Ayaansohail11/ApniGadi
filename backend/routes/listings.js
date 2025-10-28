const express = require('express');
const multer = require('multer');
const Listing = require('../models/Listing');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Get all listings with filters
router.get('/', async (req, res) => {
  try {
    const { 
      vehicleType, 
      brand, 
      minPrice, 
      maxPrice, 
      minMileage, 
      maxMileage, 
      sort = 'createdAt',
      page = 1,
      limit = 6 
    } = req.query;

    const filter = {};
    if (vehicleType) filter.vehicleType = vehicleType;
    if (brand) filter.brand = new RegExp(brand, 'i');
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (minMileage || maxMileage) {
      filter.mileage = {};
      if (minMileage) filter.mileage.$gte = Number(minMileage);
      if (maxMileage) filter.mileage.$lte = Number(maxMileage);
    }

    const sortOptions = {};
    if (sort === 'price-low') sortOptions.price = 1;
    else if (sort === 'price-high') sortOptions.price = -1;
    else sortOptions.createdAt = -1;

    const listings = await Listing.find(filter)
      .populate('createdBy', 'name email')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Listing.countDocuments(filter);

    res.json({
      listings,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single listing
router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('createdBy', 'name email');
    
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create listing
router.post('/', auth, upload.array('images', 5), async (req, res) => {
  try {
    const images = req.files ? req.files.map(file => file.filename) : [];
    
    const listing = new Listing({
      ...req.body,
      images,
      createdBy: req.user._id
    });

    await listing.save();
    await listing.populate('createdBy', 'name email');

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update listing
router.put('/:id', auth, upload.array('images', 5), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const images = req.files ? req.files.map(file => file.filename) : listing.images;
    
    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      { ...req.body, images },
      { new: true }
    ).populate('createdBy', 'name email');

    res.json(updatedListing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete listing
router.delete('/:id', auth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get hot deals
router.get('/hot/deals', async (req, res) => {
  try {
    const hotDeals = await Listing.find({ isHotDeal: true })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(hotDeals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;