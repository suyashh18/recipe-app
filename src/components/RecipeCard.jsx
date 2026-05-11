import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, title, image, desc, chef, category } = props.recipe;

  return (
    <Link
      to={`/recipes/detail/${id}`}
      className="group w-[280px] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
    >
      <div className="overflow-hidden relative">
        <img
          className="object-cover w-full h-[220px] group-hover:scale-110 transition-all duration-500"
          src={image}
          alt={title}
        />

        <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm capitalize">
          {category}
        </span>
      </div>

      <div className="p-4">
        <h1 className="text-xl font-bold text-white line-clamp-1">
          {title}
        </h1>

        <p className="text-sm text-red-400 mt-1">
          By {chef}
        </p>

        <p className="text-sm text-gray-400 mt-3 leading-6">
          {desc.slice(0, 90)}...
          <span className="text-orange-400 ml-1 font-medium">
            Read More
          </span>
        </p>
      </div>
    </Link>
  );
};

export default RecipeCard;