import React, { useEffect, useState } from "react";
import axios from "../utils/Axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  const getproduct = async () => {
    try {
      const response = await axios.get("/recipes");
      console.log(response.data.recipes)
      
      setProducts(response.data.recipes);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getproduct();
  }, []);

  return (
    <div className="min-h-screen px-6 py-10 text-white">
      
      {/* Hero Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
        
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-black leading-tight">
            Discover Delicious <br />
            Recipes Everyday 🍔
          </h1>

          <p className="text-gray-400 mt-5 leading-8 text-lg">
            Explore tasty recipes, save your favorites, and share your
            cooking journey with food lovers around the world.
          </p>

          <button className="mt-7 bg-red-400 hover:bg-red-500 transition-all duration-300 px-6 py-3 rounded-full font-semibold">
            Explore Recipes
          </button>
        </div>

        <img
          className="w-[320px] drop-shadow-2xl"
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop"
          alt=""
        />
      </div>

      {/* Featured Section */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-black">
              Featured Recipes
            </h2>

            <p className="text-gray-400 mt-2">
              Handpicked recipes for you ✨
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {products.slice(0, 16).map((product) => (
    <div
      key={product.id}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-lg"
    >
      <img
        className="h-[220px] w-full object-cover"
        src={product.image}
        alt=""
      />

      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs bg-red-400/20 text-red-300 px-3 py-1 rounded-full">
            {product.cuisine}
          </span>

          <span className="text-yellow-400 text-sm">
            ⭐ {product.rating}
          </span>
        </div>

        <h3 className="text-xl font-bold mt-4 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-gray-400 text-sm mt-3 line-clamp-2">
          {product.ingredients.slice(0, 3).join(", ")}
        </p>

        <Link
          to={`/recipes/detail/${product.id}`}
          className="inline-block mt-5 bg-red-400 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium transition-all"
        >
          View Recipe
        </Link>
      </div>
    </div>
  ))}
</div>
      </div>
    </div>
  );
};

export default Home;