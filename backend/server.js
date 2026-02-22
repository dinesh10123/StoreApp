require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const storeOwnerRoutes = require('./routes/storeOwner');

const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGINS || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'store_rating_db';

mongoose.connect(`${MONGO_URL}/${DB_NAME}`)
  .then(() => {
    console.log('Connected to MongoDB successfully');

    // Create default admin user if not exists
    createDefaultAdmin();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Function to create default admin user
async function createDefaultAdmin() {
  try {
    const User = require('./models/User');
    const existingAdmin = await User.findOne({ email: 'admin@storerating.com' });

    if (!existingAdmin) {
      const admin = new User({
        id: crypto.randomUUID(),
        name: 'System Administrator Account',
        email: 'admin@storerating.com',
        password: 'Admin@123456',
        address: '123 Admin Street, Default City, State 12345, Country Admin Building Floor 5',
        role: 'admin'
      });

      await admin.save();
      console.log('Default admin user created:');
      console.log('Email: admin@storerating.com');
      console.log('Password: Admin@123456');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
}

// Routes
app.get('/api', (req, res) => {
  res.json({ message: 'Store Rating API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/store-owner', storeOwnerRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
