import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkStyle = ({ isActive }) =>
    `relative px-4 py-2 rounded-full transition-all duration-300 
     ${
       isActive
         ? "bg-red-400 text-white shadow-md"
         : "text-gray-300 hover:text-white hover:bg-zinc-800"
     }`;

  return (
    <nav className="w-full flex items-center justify-center mt-6 mb-10">
      <div className="flex items-center gap-3 bg-zinc-900/80 border border-zinc-800 px-4 py-3 rounded-full shadow-lg backdrop-blur-md">
        <NavLink to="/" className={navLinkStyle}>
          Home
        </NavLink>

        <NavLink to="/about" className={navLinkStyle}>
          About
        </NavLink>

        <NavLink to="/recipes" className={navLinkStyle}>
          Recipes
        </NavLink>

        <NavLink to="/create-recipe" className={navLinkStyle}>
          Create Recipe
        </NavLink>

        <NavLink to="/fav" className={navLinkStyle}>
          Favorite
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;