import React, { useContext, useState } from "react";
import { recipecontext } from "../context/RecipeContext";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const params = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm();

  const { data, setData } = useContext(recipecontext);

  const [favorite, setfavorite] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  const recipe = data.find((recipe) => recipe.id == params.id);

  // Update Recipe
  const UpdateHandler = (updatedRecipe) => {
    const index = data.findIndex(
      (recipe) => recipe.id == params.id
    );

    const copydata = [...data];

    copydata[index] = {
      ...copydata[index],
      ...updatedRecipe,
    };

    setData(copydata);

    localStorage.setItem(
      "recipes",
      JSON.stringify(copydata)
    );

    toast.success("Recipe Updated!");
  };

  // Delete Recipe
  const deletehandler = () => {
    const filterdata = data.filter(
      (r) => r.id != params.id
    );

    setData(filterdata);

    localStorage.setItem(
      "recipes",
      JSON.stringify(filterdata)
    );

    // remove from favorite too
    const favfilter = favorite.filter(
      (f) => f.id != recipe.id
    );

    setfavorite(favfilter);

    localStorage.setItem(
      "fav",
      JSON.stringify(favfilter)
    );

    toast.success("Recipe Deleted");

    navigate("/recipes");
  };

  // Add Favorite
  const favhandler = () => {
    const exists = favorite.find(
      (f) => f.id == recipe.id
    );

    if (!exists) {
      const copyfav = [...favorite, recipe];

      setfavorite(copyfav);

      localStorage.setItem(
        "fav",
        JSON.stringify(copyfav)
      );

      toast.success("Added To Favorites");
    }
  };

  // Remove Favorite
  const unfavhandler = () => {
    const favfilter = favorite.filter(
      (f) => f.id != recipe.id
    );

    setfavorite(favfilter);

    localStorage.setItem(
      "fav",
      JSON.stringify(favfilter)
    );

    toast.success("Removed From Favorites");
  };

  return recipe ? (
    <div className="min-h-screen px-6 py-10 text-white">
      
      <div className="grid lg:grid-cols-2 gap-10">
        
        {/* Left Section */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          
          <div className="relative">
            <img
              className="w-full h-[350px] object-cover"
              src={recipe.image}
              alt=""
            />

            {favorite.some((f) => f.id == recipe.id) ? (
              <i
                onClick={unfavhandler}
                className="ri-heart-fill absolute top-5 right-5 text-4xl text-red-400 cursor-pointer"
              ></i>
            ) : (
              <i
                onClick={favhandler}
                className="ri-heart-line absolute top-5 right-5 text-4xl text-white cursor-pointer"
              ></i>
            )}
          </div>

          <div className="p-7">
            <p className="text-red-400 capitalize mb-2">
              {recipe.category}
            </p>

            <h1 className="text-5xl font-black leading-tight">
              {recipe.title}
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              By {recipe.chef}
            </p>

            <p className="text-gray-300 leading-8 mt-6">
              {recipe.desc}
            </p>

            {/* Ingredients */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-3">
                Ingredients
              </h2>

              <p className="text-gray-400 leading-7">
                {recipe.ingr}
              </p>
            </div>

            {/* Instructions */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-3">
                Instructions
              </h2>

              <p className="text-gray-400 leading-7">
                {recipe.inst}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          
          <h2 className="text-4xl font-black mb-8">
            Edit Recipe
          </h2>

          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit(UpdateHandler)}
          >
            <input
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
              {...register("title")}
              defaultValue={recipe.title}
              type="text"
              placeholder="Recipe Title"
            />

            <input
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
              {...register("image")}
              type="url"
              defaultValue={recipe.image}
              placeholder="Enter Image URL"
            />

            <input
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
              {...register("chef")}
              defaultValue={recipe.chef}
              type="text"
              placeholder="Chef Name"
            />

            <textarea
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 min-h-[120px] outline-none focus:border-red-400 transition-all"
              {...register("desc")}
              defaultValue={recipe.desc}
              placeholder="Recipe Description"
            />

            <textarea
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 min-h-[120px] outline-none focus:border-red-400 transition-all"
              {...register("ingr")}
              defaultValue={recipe.ingr}
              placeholder="Ingredients"
            />

            <textarea
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 min-h-[120px] outline-none focus:border-red-400 transition-all"
              {...register("inst")}
              defaultValue={recipe.inst}
              placeholder="Instructions"
            />

            <select
              className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
              {...register("category")}
              defaultValue={recipe.category}
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="supper">Supper</option>
              <option value="dinner">Dinner</option>
            </select>

            <button className="mt-3 bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-3 rounded-xl font-semibold">
              Update Recipe
            </button>

            <button
              type="button"
              onClick={deletehandler}
              className="bg-red-500 hover:bg-red-600 transition-all duration-300 py-3 rounded-xl font-semibold"
            >
              Delete Recipe
            </button>
          </form>
        </div>
      </div>
    </div>
  ) : (
    <div className="h-screen flex items-center justify-center text-3xl text-gray-400">
      Loading...
    </div>
  );
};

export default SingleRecipe;