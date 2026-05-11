import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  const { data, setData } = useContext(recipecontext);

  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();

    const copydata = [...data];
    copydata.push(recipe);

    setData(copydata);

    localStorage.setItem("recipes", JSON.stringify(copydata));

    toast.success("New Recipe Created!");

    navigate("/recipes");

    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white">
            Create New Recipe
          </h1>

          <p className="text-gray-400 mt-2">
            Share your favorite recipe with the world 🍴
          </p>
        </div>

        <form
          onSubmit={handleSubmit(SubmitHandler)}
          className="flex flex-col gap-5"
        >
          <input
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
            {...register("title")}
            type="text"
            placeholder="Recipe Title"
          />

          <input
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
            {...register("image")}
            type="url"
            placeholder="Enter Image URL"
          />

          <input
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
            {...register("chef")}
            type="text"
            placeholder="Chef Name"
          />

          <textarea
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all min-h-[120px]"
            {...register("desc")}
            placeholder="Enter Recipe Description"
          />

          <textarea
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all min-h-[120px]"
            {...register("ingr")}
            placeholder="Write ingredients separated by commas"
          ></textarea>

          <textarea
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all min-h-[120px]"
            {...register("inst")}
            placeholder="Write instructions separated by commas"
          ></textarea>

          <select
            className="bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-400 transition-all"
            {...register("category")}
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="supper">Supper</option>
            <option value="dinner">Dinner</option>
          </select>

          <button className="mt-3 bg-red-400 hover:bg-red-500 text-white font-semibold py-3 rounded-xl transition-all duration-300">
            Save Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;