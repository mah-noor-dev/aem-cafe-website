const Menu = require('../models/Menu');
const cloudinary = require('../config/cloudinary').cloudinary;

const getMenuItems = async (req, res) => {
  try {
    const pageSize = 12;
    const page = Number(req.query.page) || 1;

    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const category = req.query.category ? { category: req.query.category } : {};
    const availability = req.query.available ? { availability: true } : {};
    const priceRange = req.query.minPrice || req.query.maxPrice
      ? {
          price: {
            ...(req.query.minPrice && { $gte: Number(req.query.minPrice) }),
            ...(req.query.maxPrice && { $lte: Number(req.query.maxPrice) }),
          },
        }
      : {};

    const sortBy = req.query.sortBy || '-createdAt';

    const count = await Menu.countDocuments({
      ...keyword,
      ...category,
      ...availability,
      ...priceRange,
    });

    const menuItems = await Menu.find({
      ...keyword,
      ...category,
      ...availability,
      ...priceRange,
    })
      .sort(sortBy)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      menuItems,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id).populate('ratings.user', 'name avatar');

    if (menuItem) {
      res.json(menuItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getFeaturedItems = async (req, res) => {
  try {
    const featuredItems = await Menu.find({ featured: true, availability: true }).limit(6);
    const popularItems = await Menu.find({ popular: true, availability: true })
      .sort({ averageRating: -1 })
      .limit(8);

    res.json({ featuredItems, popularItems });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      ingredients,
      isVegetarian,
      isVegan,
      isGlutenFree,
      spiceLevel,
      preparationTime,
      popular,
      featured,
    } = req.body;

    const menuItem = new Menu({
      name,
      description,
      price,
      category,
      image: '/images/default-food.jpg',
      ingredients: ingredients ? JSON.parse(ingredients) : [],
      isVegetarian,
      isVegan,
      isGlutenFree,
      spiceLevel,
      preparationTime,
      popular,
      featured,
    });

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'aem-cafe/menu',
      });
      menuItem.image = result.secure_url;
    }

    const createdItem = await menuItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    menuItem.name = req.body.name || menuItem.name;
    menuItem.description = req.body.description || menuItem.description;
    menuItem.price = req.body.price || menuItem.price;
    menuItem.category = req.body.category || menuItem.category;
    menuItem.isVegetarian = req.body.isVegetarian ?? menuItem.isVegetarian;
    menuItem.isVegan = req.body.isVegan ?? menuItem.isVegan;
    menuItem.isGlutenFree = req.body.isGlutenFree ?? menuItem.isGlutenFree;
    menuItem.spiceLevel = req.body.spiceLevel ?? menuItem.spiceLevel;
    menuItem.preparationTime = req.body.preparationTime || menuItem.preparationTime;
    menuItem.availability = req.body.availability ?? menuItem.availability;
    menuItem.popular = req.body.popular ?? menuItem.popular;
    menuItem.featured = req.body.featured ?? menuItem.featured;

    if (req.body.ingredients) {
      menuItem.ingredients = JSON.parse(req.body.ingredients);
    }

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'aem-cafe/menu',
      });
      menuItem.image = result.secure_url;
    }

    const updatedItem = await menuItem.save();
    res.json(updatedItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    await Menu.deleteOne({ _id: menuItem._id });
    res.json({ message: 'Menu item removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await Menu.distinct('category');
    const categoryCounts = await Promise.all(
      categories.map(async (category) => {
        const count = await Menu.countDocuments({ category, availability: true });
        return { name: category, count };
      })
    );

    res.json(categoryCounts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  getFeaturedItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getCategories,
};