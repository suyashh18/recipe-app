import React from "react";
import RecipeCard from "../components/RecipeCard";

const Fav = () => {
  const favorite = JSON.parse(localStorage.getItem("fav")) || [];

  const renderrecipes = favorite.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));

  return (
    <div className="min-h-screen px-6 py-10">
      
      <div className="mb-10">
        <h1 className="text-5xl font-black text-white">
          Favorite Recipes
        </h1>

        <p className="text-gray-400 mt-2">
          Your saved recipes all in one place ❤️
        </p>
      </div>

      {favorite.length > 0 ? (
        <div className="flex flex-wrap gap-6">
          {renderrecipes}
        </div>
      ) : (
        <div className="h-[60vh] flex items-center justify-center">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-10 py-12 text-center shadow-xl">
            
            <h2 className="text-3xl font-bold text-white mb-3">
              No Favorites Yet
            </h2>

            <p className="text-gray-400 max-w-md leading-7">
              Looks like you haven’t added any recipes to your favorites.
              Start exploring and save the recipes you love.
            </p>

            <div className="text-6xl mt-6">
              🍕
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fav;