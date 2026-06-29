import axios from "axios";
import React, { useEffect, useState } from "react";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/recipes");
      setRecipes(res.data.recipes);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter recipes based on search
  const filteredRecipes = recipes.filter((rec) =>
    rec.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="recipes-page">
      <h1 className="page-title">🍽️ Our Delicious Recipes</h1>

      {/* Search Bar */}
      <input
        type="text"
        className="search-bar"
        placeholder="Search recipes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="recipes-container">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((rec) => (
            <div className="recipe-card" key={rec.id}>
              <img
                src={rec.image}
                alt={rec.name}
                className="recipe-image"
              />

              <div className="recipe-body">
                <h2>{rec.name}</h2>

                <div className="meal-types">
                  {(rec.mealType || []).map((meal, index) => (
                    <span key={index} className="meal-badge">
                      {meal}
                    </span>
                  ))}
                </div>

                <p className="rating">
                  ⭐ <strong>{rec.rating}</strong> / 5
                </p>

                <div className="recipe-info">
                  <div className="ingredients">
                    <h3>🥗 Ingredients</h3>
                    <ul>
                      {(rec.ingredients || []).map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="instructions">
                    <h3>👨‍🍳 Instructions</h3>
                    <ol>
                      {(rec.instructions || []).map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h2 style={{ textAlign: "center", marginTop: "20px" }}>
            No recipes found 😔
          </h2>
        )}
      </div>
    </div>
  );
};

export default Recipes;