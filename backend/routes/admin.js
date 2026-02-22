const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const crypto = require('crypto');
const User = require('../models/User');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// All routes require admin role
router.use(authenticateToken, authorizeRole('admin'));

// Validation for user creation
const validateUserCreation = [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email')
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('password')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be between 8 and 16 characters')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter')
    .matches(/[!@#$%^&*(),.?\":{}|<>]/)
    .withMessage('Password must contain at least one special character'),
  body('address')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters'),
  body('role')
    .isIn(['admin', 'user', 'store_owner'])
    .withMessage('Invalid role')
];

// Get dashboard statistics
router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStores = await Store.countDocuments();
    const totalRatings = await Rating.countDocuments();

    res.json({
      totalUsers,
      totalStores,
      totalRatings
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// Add new user (admin or normal user)
router.post('/users', validateUserCreation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, address, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const user = new User({
      id: crypto.randomUUID(),
      name,
      email,
      password,
      address,
      role
    });

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: 'User created successfully',
      user: userResponse
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Add new store
router.post('/stores', [
  body('name')
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email')
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('address')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters'),
  body('ownerName')
    .isLength({ min: 20, max: 60 })
    .withMessage('Owner name must be between 20 and 60 characters'),
  body('ownerPassword')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be between 8 and 16 characters')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter')
    .matches(/[!@#$%^&*(),.?\":{}|<>]/)
    .withMessage('Password must contain at least one special character')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, address, ownerName, ownerPassword } = req.body;

    // Check if store already exists
    const existingStore = await Store.findOne({ email });
    if (existingStore) {
      return res.status(400).json({ error: 'Store with this email already exists' });
    }

    // Generate unique email for store owner
    const ownerEmail = `owner_${email}`;

    // Check if owner email exists
    const existingOwner = await User.findOne({ email: ownerEmail });
    if (existingOwner) {
      return res.status(400).json({ error: 'Store owner already exists' });
    }

    // Create store owner user
    const storeOwner = new User({
      id: crypto.randomUUID(),
      name: ownerName,
      email: ownerEmail,
      password: ownerPassword,
      address,
      role: 'store_owner'
    });

    await storeOwner.save();

    // Create store
    const store = new Store({
      id: crypto.randomUUID(),
      name,
      email,
      address,
      ownerId: storeOwner.id
    });

    await store.save();

    // Update owner with storeId
    storeOwner.storeId = store.id;
    await storeOwner.save();

    res.status(201).json({
      message: 'Store created successfully',
      store,
      owner: {
        id: storeOwner.id,
        name: storeOwner.name,
        email: storeOwner.email
      }
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ error: 'Failed to create store' });
  }
});

// Get all stores with ratings
router.get('/stores', async (req, res) => {
  try {
    const { name, email, address, sortBy = 'name', sortOrder = 'asc' } = req.query;

    // Build filter
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
    if (email) filter.email = new RegExp(email, 'i');
    if (address) filter.address = new RegExp(address, 'i');

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const stores = await Store.find(filter).sort(sort);

    // Get ratings for each store
    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.find({ storeId: store.id });
        const avgRating = ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
          : 0;

        return {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address,
          rating: avgRating.toFixed(1)
        };
      })
    );

    res.json(storesWithRatings);
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', sortOrder = 'asc' } = req.query;

    // Build filter
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
    if (email) filter.email = new RegExp(email, 'i');
    if (address) filter.address = new RegExp(address, 'i');
    if (role) filter.role = role;

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const users = await User.find(filter).select('-password').sort(sort);

    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user details by ID
router.get('/users/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findOne({ id: userId }).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let userDetails = user.toObject();

    // If user is a store owner, include store rating
    if (user.role === 'store_owner' && user.storeId) {
      const ratings = await Rating.find({ storeId: user.storeId });
      const avgRating = ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
        : 0;

      userDetails.storeRating = avgRating.toFixed(1);
    }

    res.json(userDetails);
  } catch (error) {
    console.error('Get user details error:', error);
    res.status(500).json({ error: 'Failed to fetch user details' });
  }
});

module.exports = router;
