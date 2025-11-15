import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full h-24 bg-purple-700 text-white shadow-lg sticky top-0 z-50">
      <div className="w-full px-8 flex justify-between items-center h-full">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full border-2 border-white bg-white flex items-center justify-center">
            <span className="text-2xl">🔐</span>
          </div>
          <span className="text-4xl font-extrabold tracking-wide">
            Auth System
          </span>
        </div>

        <div className="flex space-x-12 text-2xl font-bold">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/login" className="hover:underline">Login</Link>
          <Link to="/register" className="hover:underline">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
