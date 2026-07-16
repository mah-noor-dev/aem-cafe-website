const Review = require('../models/Review');
const Menu = require('../models/Menu');

const createReview = async (req, res) => {
  try {
    const { menuItemId, rating, title, comment } = req.body;

    const menuItem = await Menu.findById(menuItemId);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      menuItem: menuItemId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this item' });
    }

    const review = new Review({
      user: req.user._id,
      menuItem: menuItemId,
      rating,
      title,
      comment,
      isVerified: true,
    });

    if (req.files && req.files.length > 0) {
      review.images = req.files.map((file) => file.path);
    }

    const createdReview = await review.save();

    const reviews = await Review.find({ menuItem: menuItemId });
    menuItem.numReviews = reviews.length;
    menuItem.averageRating =
      reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

    await menuItem.save();

    res.status(201).json(createdReview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getReviewsByMenuItem = async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.menuItemId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const likeReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    const index = review.likes.indexOf(req.user._id);

    if (index === -1) {
      review.likes.push(req.user._id);
    } else {
      review.likes.splice(index, 1);
    }

    await review.save();
    res.json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Review.deleteOne({ _id: review._id });

    const menuItem = await Menu.findById(review.menuItem);
    const reviews = await Review.find({ menuItem: review.menuItem });
    menuItem.numReviews = reviews.length;
    menuItem.averageRating =
      reviews.length > 0
        ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length
        : 0;

    await menuItem.save();

    res.json({ message: 'Review removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createReview,
  getReviewsByMenuItem,
  likeReview,
  deleteReview,
};