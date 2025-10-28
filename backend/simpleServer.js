const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./simpleAuth'));

app.get('/', (req, res) => {
  res.json({ message: 'ApniGadi Simple Server Running!' });
});

const PORT = 5003;
app.listen(PORT, () => {
  console.log(`🚀 Simple Server running on port ${PORT}`);
});