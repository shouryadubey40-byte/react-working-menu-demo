import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Recipes.css";

const Recipes = () => {
  const [recipeList, setRecipeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecipes();
  }, []);

  const loadRecipes = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes?limit=20");
      setRecipeList(response.data.recipes);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2 className="loading">Loading Recipes...</h2>;

  return (
    <div className="recipeContainer">
      <h1 className="heading">🍴 Delight Menu Recipes</h1>

      <div className="container">
        <div className="row">
          {recipeList.map((recipe) => (
            <div className="col-lg-4 col-md-6 mb-4" key={recipe.id}>
              <div className="recipeCard">
                <img src={recipe.image} alt={recipe.name} className="recipeImage" />

                <div className="recipeBody">
                  <h3>{recipe.name}</h3>

                  <div className="badges">
                    <span className="badge bg-success">{recipe.cuisine}</span>
                    <span className="badge bg-danger">{recipe.difficulty}</span>
                  </div>

                  <div className="details">
                    <span>⏱ {recipe.prepTimeMinutes} min</span>
                    <span>🍳 {recipe.cookTimeMinutes} min</span>
                    <span>👥 {recipe.servings}</span>
                    <span>⭐ {recipe.rating}</span>
                  </div>

                  <div className="content">
                    <div className="left">
                      <h5>Ingredients</h5>
                      <ul>
                        {recipe.ingredients.slice(0, 6).map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="right">
                      <h5>Instructions</h5>
                      <ol>
                        {recipe.instructions.slice(0, 4).map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="footer">
                    <p><strong>Calories:</strong> {recipe.caloriesPerServing}</p>
                    <p><strong>Meal:</strong> {recipe.mealType.join(", ")}</p>
                    <p><strong>Tags:</strong> {recipe.tags.join(", ")}</p>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipes;