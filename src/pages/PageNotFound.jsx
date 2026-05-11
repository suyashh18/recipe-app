import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      
      <div className="text-center">
        
        <h1 className="text-[140px] md:text-[180px] font-black text-red-400 leading-none">
          404
        </h1>

        <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-400 mt-5 max-w-md mx-auto leading-7">
          The page you’re looking for doesn’t exist or may have been moved.
          Try going back to the homepage.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-red-400 hover:bg-red-500 transition-all duration-300 px-6 py-3 rounded-full text-white font-semibold"
        >
          Back To Home
        </Link>

        <div className="text-6xl mt-10">
          🍕
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;