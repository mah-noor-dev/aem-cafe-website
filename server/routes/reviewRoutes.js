const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Review = require('../models/Review');
const Menu = require('../models/Menu');

// Create review
router.post('/', protect, async (req, res) => {
  try {
    const { menuItemId, rating, title, comment } = req.body;

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      menuItem: menuItemId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Already reviewed this item' });
    }

    const review = new Review({
      user: req.user._id,
      menuItem: menuItemId,
      rating,
      title,
      comment,
    });

    const createdReview = await review.save();
    res.status(201).json(createdReview);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get reviews for a menu item
router.get('/menu/:menuItemId', async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.menuItemId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;