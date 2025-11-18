# Saffron Spoon - Restaurant Menu Display API

## About the Restaurant
Saffron Spoon is a cozy restaurant serving a fusion of Indian and global flavours. We focus on fresh ingredients, vibrant spices, and a welcoming dining experience.

## Project Description
This project implements a simple **Restaurant Menu Display API** built with **Node.js** and **Express.js**, and a small frontend page (HTML/CSS/JavaScript) that fetches and displays menu data from the API.

**Technologies used:** Node.js, Express.js, HTML, CSS, JavaScript

## Menu Categories Available
- Appetizer
- Main Course
- Dessert
- Beverage

## Project Structure
```
restaurant-menu-api/
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ script.js
├─ .gitignore
├─ package.json
├─ README.md
└─ server.js
```

## API Documentation

### 1) GET `/menu`
- **Method:** GET  
- **Description:** Returns a list of all menu items.  
- **Sample Response:**
```json
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 350,
    "isVegetarian": true,
    "description": "Classic pizza with tomato, fresh basil and mozzarella"
  }
]
```

### 2) GET `/menu/vegetarian`
- **Method:** GET  
- **Description:** Returns only vegetarian menu items (`isVegetarian: true`).  
- **Sample Response:**
```json
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 350,
    "isVegetarian": true,
    "description": "Classic pizza with tomato, fresh basil and mozzarella"
  }
]
```

### 3) GET `/menu/categories`
- **Method:** GET  
- **Description:** Returns all unique menu categories with an item count.  
- **Sample Response:**
```json
{
  "categories": [
    {
      "name": "Appetizer",
      "itemCount": 2
    },
    {
      "name": "Main Course",
      "itemCount": 2
    }
  ]
}
```

## Installation & Setup Instructions

1. **Clone the repository**
```bash
git clone <REPO_URL>
cd restaurant-menu-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
```

4. **Access**
- API endpoints: `http://localhost:3000/menu`, `http://localhost:3000/menu/vegetarian`, `http://localhost:3000/menu/categories`
- Frontend: Open `http://localhost:3000/` in your browser

> **Note:** Replace `<REPO_URL>` with your GitHub repository URL once you push the code.

## Features
- Returns full menu via API
- Filters vegetarian items
- Returns categories with counts
- Simple frontend that fetches and renders API data
- In-memory data (no database required)

## GitHub Repository Link
Add your repository URL here after pushing the project to GitHub.

## Author Information
Your Name
