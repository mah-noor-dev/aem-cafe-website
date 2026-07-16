const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Menu = require('./models/Menu');

dotenv.config();

const sampleItems = [
  {
    name: 'Classic Espresso',
    description: 'Rich and bold single shot of our signature espresso blend',
    price: 3.50,
    category: 'coffee',
    ingredients: ['Arabica Coffee Beans'],
    preparationTime: 5,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500',
  },
  {
    name: 'Caramel Latte',
    description: 'Smooth espresso with steamed milk and caramel drizzle',
    price: 5.50,
    category: 'coffee',
    ingredients: ['Espresso', 'Steamed Milk', 'Caramel Syrup'],
    preparationTime: 7,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500',
  },
  {
    name: 'Matcha Green Tea',
    description: 'Premium Japanese matcha whisked to perfection',
    price: 4.50,
    category: 'tea',
    ingredients: ['Matcha Powder', 'Hot Water'],
    preparationTime: 5,
    popular: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500',
  },
  {
    name: 'Butter Croissant',
    description: 'Flaky, buttery French croissant baked fresh daily',
    price: 4.00,
    category: 'pastries',
    ingredients: ['Flour', 'Butter', 'Yeast', 'Sugar', 'Salt'],
    preparationTime: 3,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=500',
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate layer cake with ganache frosting',
    price: 7.00,
    category: 'desserts',
    ingredients: ['Chocolate', 'Flour', 'Eggs', 'Butter', 'Sugar'],
    preparationTime: 5,
    popular: false,
    featured: true,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
  },
  {
    name: 'Avocado Toast',
    description: 'Sourdough bread topped with fresh avocado and seasonings',
    price: 8.50,
    category: 'sandwiches',
    ingredients: ['Sourdough Bread', 'Avocado', 'Cherry Tomatoes', 'Red Pepper Flakes'],
    preparationTime: 10,
    isVegetarian: true,
    isVegan: true,
    popular: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500',
  },
  {
    name: 'Iced Caramel Macchiato',
    description: 'Layered iced coffee with vanilla and caramel',
    price: 6.00,
    category: 'beverages',
    ingredients: ['Espresso', 'Milk', 'Vanilla Syrup', 'Caramel Sauce', 'Ice'],
    preparationTime: 7,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500',
  },
  {
    name: 'Blueberry Muffin',
    description: 'Fresh baked muffin loaded with blueberries',
    price: 4.50,
    category: 'pastries',
    ingredients: ['Flour', 'Blueberries', 'Sugar', 'Eggs', 'Butter'],
    preparationTime: 3,
    popular: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
  },
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB...');
    await Menu.deleteMany({});
    await Menu.insertMany(sampleItems);
    console.log('Sample data inserted successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });