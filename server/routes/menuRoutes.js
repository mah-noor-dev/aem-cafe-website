const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const Menu = require('../models/Menu');
const upload = require('../middleware/uploadMiddleware');

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const items = await Menu.find({});
    res.json({ menuItems: items, page: 1, pages: 1 });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get featured items
router.get('/featured', async (req, res) => {
  try {
    const featuredItems = await Menu.find({ featured: true }).limit(6);
    const popularItems = await Menu.find({ popular: true }).limit(8);
    res.json({ featuredItems, popularItems });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Menu.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create item (with image upload)
router.post('/', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, ingredients, preparationTime, popular, featured } = req.body;
    
    const menuItem = new Menu({
      name,
      description,
      price,
      category,
      image: req.file ? `/uploads/${req.file.filename}` : 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500',
      ingredients: ingredients ? JSON.parse(ingredients) : [],
      preparationTime: preparationTime || 10,
      popular: popular || false,
      featured: featured || false,
    });

    const created = await menuItem.save();
    res.status(201).json(created);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update item
router.put('/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    item.name = req.body.name || item.name;
    item.description = req.body.description || item.description;
    item.price = req.body.price || item.price;
    item.category = req.body.category || item.category;
    item.preparationTime = req.body.preparationTime || item.preparationTime;
    item.availability = req.body.availability !== undefined ? req.body.availability : item.availability;
    item.popular = req.body.popular !== undefined ? req.body.popular : item.popular;
    item.featured = req.body.featured !== undefined ? req.body.featured : item.featured;

    if (req.body.ingredients) {
      item.ingredients = JSON.parse(req.body.ingredients);
    }

    if (req.file) {
      item.image = `/uploads/${req.file.filename}`;
    }

    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete item
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    if (item) {
      await Menu.deleteOne({ _id: item._id });
      res.json({ message: 'Item deleted' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;