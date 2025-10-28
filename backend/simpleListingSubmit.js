const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, 'database.json');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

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

// Create new listing
router.post('/', upload.array('images', 5), (req, res) => {
  try {
    const {
      title, vehicleType, brand, model, year, price, mileage,
      description, location, condition, fuelType, transmission, ownerType
    } = req.body;

    // Get uploaded file names
    const images = req.files ? req.files.map(file => file.filename) : [];

    const db = readDB();
    if (!db.listings) db.listings = [];

    // Create new listing
    const newListing = {
      _id: Date.now().toString(),
      title,
      vehicleType,
      brand,
      model,
      year: parseInt(year),
      price: parseInt(price),
      mileage: parseInt(mileage),
      description,
      location,
      condition,
      fuelType,
      transmission,
      ownerType,
      images,
      isHotDeal: false,
      badges: ['New Listing'],
      createdBy: {
        _id: 'user1',
        name: 'Current User',
        email: 'user@example.com'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.listings.push(newListing);
    writeDB(db);

    res.status(201).json({
      message: 'Listing created successfully',
      listing: newListing
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;