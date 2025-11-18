/*
  Restaurant Menu Display API - server.js
  - Express server on port 3000
  - Serves static files from /public
  - /menu         -> returns all menu items
  - /menu/vegetarian -> returns vegetarian items
  - /menu/categories -> returns unique categories with counts
*/

const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory menu data
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato, fresh basil and mozzarella"
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Creamy tomato-based chicken curry served with naan"
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 260,
    isVegetarian: true,
    description: "Chargrilled cottage cheese cubes marinated in spices"
  },
  {
    id: 4,
    name: "Chicken Tandoori",
    category: "Appetizer",
    price: 320,
    isVegetarian: false,
    description: "Spiced and roasted chicken with tangy flavors"
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 150,
    isVegetarian: true,
    description: "Soft milk-solid dumplings soaked in saffron sugar syrup"
  },
  {
    id: 6,
    name: "Masala Chai",
    category: "Beverage",
    price: 80,
    isVegetarian: true,
    description: "Aromatic Indian spiced tea served hot"
  }
];

// Middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoints
app.get('/menu', (req, res) => {
  res.json(menu);
});

app.get('/menu/vegetarian', (req, res) => {
  const veg = menu.filter(item => item.isVegetarian);
  res.json(veg);
});

app.get('/menu/categories', (req, res) => {
  const counts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.keys(counts).map(name => ({ name, itemCount: counts[name] }));
  res.json({ categories });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
