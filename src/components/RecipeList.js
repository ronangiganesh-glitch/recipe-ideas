import React from 'react';

function RecipeList({ recipes }) {
  if (recipes.length === 0) {
    return <p>No recipes found. Try a different ingredient.</p>;
  }

  return (
    <div>
      {recipes.map((recipe) => (
        <div key={recipe.id} className="recipe-card">
          <h2>{recipe.title}</h2>
          <p><strong>Ingredients:</strong> {recipe.ingredients.join(', ')}</p>
          <p><strong>Instructions:</strong> {recipe.instructions}</p>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;
