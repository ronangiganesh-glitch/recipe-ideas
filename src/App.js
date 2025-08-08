import React, { useState } from 'react';
import RecipeList from './components/RecipeList';
import './App.css';

const recipes = [
  {
    id: 1,
    title: 'Tomato Soup',
    ingredients: ['tomato', 'onion', 'garlic'],
    instructions: 'Boil tomatoes, blend them, and cook with spices.'
  },
  {
    id: 2,
    title: 'Veg Sandwich',
    ingredients: ['bread', 'tomato', 'cucumber'],
    instructions: 'Place sliced veggies between bread with butter.'
  },
  {
    id: 3,
    title: 'Aloo Curry',
    ingredients: ['potato', 'onion', 'tomato'],
    instructions: 'Boil potatoes, sauté onion and tomato, then mix.'
  },
  {
    id: 4,
    title: 'Fried Rice',
    ingredients: ['rice', 'carrot', 'capsicum'],
    instructions: 'Stir-fry vegetables and mix with boiled rice.'
  }
];

function App() {
  const [query, setQuery] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  const handleSearch = () => {
    const search = query.toLowerCase();
    const results = recipes.filter(recipe =>
      recipe.ingredients.some(ing => ing.toLowerCase().includes(search))
    );
    setFilteredRecipes(results);
  };

  return (
    <div className="App">
      <h1>Recipe Ideas Finder</h1>
      <input
        type="text"
        placeholder="Enter an ingredient..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <RecipeList recipes={filteredRecipes} />
    </div>
  );
}

export default App;
