import React, { useState, useEffect } from "react";
import { Card } from "../UI/Card";

export const Movie = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("batman");
  const [loading, setLoading] = useState(false);

  // 🧠 Fetch movies from OMDb API
  const fetchMovies = async (query) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=3528c12e&s=${query}`
      );
      const data = await res.json();
      setMovies(data.Search || []);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching movies:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(searchTerm);
  }, []);

  // 🔍 Handle Search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchMovies(searchTerm);
    }
  };
   
  return (
    <section className="min-h-screen bg-gray-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Search Box */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10"
        >
          <input
            type="text"
            placeholder="Search your favorite movie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-96 px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
          />
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full font-semibold transition"
          >
            🔍 Search
          </button>
        </form>

        {/* Movie Cards */}
        {loading ? (
          <p className="text-center text-gray-400 text-lg">Loading movies...</p>
        ) : movies.length > 0 ? (
          <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {movies.map((movie) => (
              <Card key={movie.imdbID} curMovie={movie} />
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-400 text-lg">
            No movies found. Try another search.
          </p>
        )}
      </div>
    </section>
  );
};
