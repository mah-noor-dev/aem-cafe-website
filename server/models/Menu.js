const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 500,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['coffee', 'tea', 'pastries', 'sandwiches', 'desserts', 'beverages', 'specials'],
    default: 'coffee',
  },
  image: {
    type: String,
    required: [true, 'Image is required'],
  },
  ingredients: [{
    type: String,
    trim: true,
  }],
  isVegetarian: {
    type: Boolean,
    default: false,
  },
  isVegan: {
    type: Boolean,
    default: false,
  },
  isGlutenFree: {
    type: Boolean,
    default: false,
  },
  spiceLevel: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  preparationTime: {
    type: Number,
    min: 1,
    max: 60,
    default: 10,
  },
  availability: {
    type: Boolean,
    default: true,
  },
  popular: {
    type: Boolean,
    default: false,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  discount: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    validUntil: Date,
  },
  ratings: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    review: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
  averageRating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

menuSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

menuSchema.index({ name: 'text', description: 'text' });
menuSchema.index({ category: 1 });
menuSchema.index({ price: 1 });

module.exports = mongoose.model('Menu', menuSchema);