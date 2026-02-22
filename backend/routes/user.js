const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const crypto = require('crypto');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const User = require('../models/User');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// All routes require user role
router.use(authenticateToken, authorizeRole('user'));

// Get all stores with ratings
router.get('/stores', async (req, res) => {
  try {
    const { name, address, sortBy = 'name', sortOrder = 'asc' } = req.query;

    // Build filter
    const filter = {};
    if (name) filter.name = new RegExp(name, 'i');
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

        // Get user's rating for this store
        const userRating = await Rating.findOne({
          storeId: store.id,
          userId: req.user.userId
        });

        return {
          id: store.id,
          name: store.name,
          address: store.address,
          overallRating: avgRating.toFixed(1),
          userRating: userRating ? userRating.rating : null,
          ratingId: userRating ? userRating.id : null
        };
      })
    );

    res.json(storesWithRatings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
});

// Submit rating for a store
router.post('/ratings', [
  body('storeId').notEmpty().withMessage('Store ID is required'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { storeId, rating } = req.body;

    // Check if store exists
    const store = await Store.findOne({ id: storeId });
    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Check if user has already rated this store
    const existingRating = await Rating.findOne({
      storeId,
      userId: req.user.userId
    });

    if (existingRating) {
      return res.status(400).json({ error: 'You have already rated this store. Use update endpoint to modify your rating.' });
    }

    // Create new rating
    const newRating = new Rating({
      id: crypto.randomUUID(),
      storeId,
      userId: req.user.userId,
      rating
    });

    await newRating.save();

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: newRating
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit rating' });
  }
});

// Update rating for a store
router.put('/ratings/:ratingId', [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { ratingId } = req.params;
    const { rating } = req.body;

    // Find rating and verify ownership
    const existingRating = await Rating.findOne({
      id: ratingId,
      userId: req.user.userId
    });

    if (!existingRating) {
      return res.status(404).json({ error: 'Rating not found or you do not have permission to update it' });
    }

    existingRating.rating = rating;
    await existingRating.save();

    res.json({
      message: 'Rating updated successfully',
      rating: existingRating
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update rating' });
  }
});

module.exports = router;