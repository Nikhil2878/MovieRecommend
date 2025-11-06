import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-red-500 font-semibold border-b-2 border-red-500"
      : "text-gray-300 hover:text-white transition";

  return (
    <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-3 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-red-500">
          🎬 MoviePrapti
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/movie" className={linkClass}>
            Movies
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/movierecommender" className={linkClass}>
            Movies Recommender
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden md:flex space-x-3">
          <NavLink
            to="/signin"
            className="px-4 py-2 rounded-full border border-gray-500 hover:bg-gray-700 transition"
          >
            Sign In
          </NavLink>
          <NavLink
            to="/signup"
            className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 transition"
          >
            Sign Up
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800">
          <nav className="flex flex-col items-center py-3 space-y-3">
            <NavLink to="/" className={linkClass} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/movie" className={linkClass} onClick={() => setMenuOpen(false)}>
              Movies
            </NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
            <NavLink
              to="/movierecommender"
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              Movie Recommender
            </NavLink>
            <NavLink to="/contact" className={linkClass} onClick={() => setMenuOpen(false)}>
              Contact
            </NavLink>
            <div className="flex gap-4 pt-3">
              <NavLink
                to="/signin"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2 rounded-full border border-gray-500 hover:bg-gray-700 transition"
              >
                Sign In
              </NavLink>
              <NavLink
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 transition"
              >
                Sign Up
              </NavLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
