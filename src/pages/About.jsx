import React from "react";

const About = () => {
  return (
    <div className="min-h-screen px-6 py-14 text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black mb-4">
            About Our Recipes
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto leading-7">
            Discover delicious recipes made with love. From quick breakfasts
            to healthy dinners, our goal is to make cooking simple, fun,
            and enjoyable for everyone.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">
              Fresh Recipes
            </h2>

            <p className="text-gray-400 leading-7">
              Explore handpicked recipes with easy instructions and simple
              ingredients for everyday cooking.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">
              Easy To Cook
            </h2>

            <p className="text-gray-400 leading-7">
              Whether you're a beginner or a food lover, our recipes are
              designed to be easy and beginner friendly.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">
              Community Driven
            </h2>

            <p className="text-gray-400 leading-7">
              Share your favorite recipes, discover new dishes, and enjoy
              cooking with people who love food just like you.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-bold mb-5">
            Cooking Brings People Together
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto leading-8">
            Our recipe platform is built for food lovers who enjoy trying
            new dishes and sharing their cooking journey. From traditional
            meals to modern recipes, we believe every dish tells a story.
          </p>

          <button className="mt-8 px-6 py-3 bg-red-400 hover:bg-red-500 transition-all duration-300 rounded-full font-semibold">
            Explore Recipes
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;