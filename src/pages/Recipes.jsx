import React, { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Recipes = () => {
  const { data } = useContext(recipecontext);

  const renderrecipes = data.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));

  return (
    <div className="min-h-screen px-6 py-10">
      
      {/* Heading */}
      <div className="mb-10">
        <h1 className="text-5xl font-black text-white">
          Explore Recipes
        </h1>

        <p className="text-gray-400 mt-2">
          Discover tasty recipes created by food lovers 🍴
        </p>
      </div>

      {/* Recipes */}
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-6">
          {renderrecipes}
        </div>
      ) : (
        <div className="h-[60vh] flex items-center justify-center">
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-10 py-12 text-center shadow-xl">
            
            <h2 className="text-3xl font-bold text-white mb-3">
              No Recipes Found
            </h2>

            <p className="text-gray-400 max-w-md leading-7">
              There are no recipes available right now. Start by creating
              your first delicious recipe and share it with everyone.
            </p>

            <div className="text-6xl mt-6">
              🍔
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipes;