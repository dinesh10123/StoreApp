const express = require('express');
const router = express.Router();
const Rating = require('../models/Rating');
const User = require('../models/User');
const Store = require('../models/Store');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// All routes require store_owner role
router.use(authenticateToken, authorizeRole('store_owner'));

// Get store ratings and users who rated
router.get('/ratings', async (req, res) => {
  try {
    const { storeId } = req.user;

    if (!storeId) {
      return res.status(400).json({ error: 'No store associated with this account' });
    }

    // Get all ratings for the store
    const ratings = await Rating.find({ storeId });

    // Calculate average rating
    const avgRating = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    // Get user details for each rating
    const ratingsWithUsers = await Promise.all(
      ratings.map(async (rating) => {
        const user = await User.findOne({ id: rating.userId }).select('id name email address');
        return {
          id: rating.id,
          rating: rating.rating,
          createdAt: rating.createdAt,
          user: user ? {
            id: user.id,
            name: user.name,
            email: user.email,
            address: user.address
          } : null
        };
      })
    );

    res.json({
      averageRating: avgRating.toFixed(1),
      totalRatings: ratings.length,
      ratings: ratingsWithUsers
    });
  } catch (error) {
    console.error('Get store ratings error:', error);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
});

// Get store details
router.get('/store', async (req, res) => {
  try {
    const { storeId } = req.user;

    if (!storeId) {
      return res.status(400).json({ error: 'No store associated with this account' });
    }

    const store = await Store.findOne({ id: storeId });
    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Get ratings
    const ratings = await Rating.find({ storeId });
    const avgRating = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    res.json({
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      averageRating: avgRating.toFixed(1),
      totalRatings: ratings.length
    });
  } catch (error) {
    console.error('Get store details error:', error);
    res.status(500).json({ error: 'Failed to fetch store details' });
  }
});

module.exports = router;
