import React from "react";
import { NavLink } from "react-router-dom";

export const Card = ({ curMovie }) => {
  const { Poster, imdbID, Title, Year } = curMovie;

  return (
    <li className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 hover:shadow-2xl">
      <div className="relative">
        <img src={Poster} alt={Title} className="w-full h-72 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      </div>

      <div className="p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-white text-lg font-semibold truncate">{Title}</h2>
          <p className="text-gray-400 text-sm mt-1">{Year}</p>
        </div>

        <div className="mt-4">
          <NavLink to={`/movie/${imdbID}`}>
            <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-full w-full transition">
              🎬 Watch Now
            </button>
          </NavLink>
        </div>
      </div>
    </li>
  );
};
