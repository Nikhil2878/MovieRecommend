import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";


export const MovieDetails = () => {
  const { movieID } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  //Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=3528c12e&i=${movieID}&plot=full`
        );
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };
    fetchMovie();
  }, [movieID]);

  //Fetch trailer from YouTube
  const fetchTrailer = async (title) => {
    try {
      const query = encodeURIComponent(`${title} official trailer`);
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&key=AIzaSyA-Mh96riR0QUIZyMp2OcDlpo8eY3XCpY0&type=video&maxResults=1`
      );
      const data = await res.json();
      const videoId = data.items?.[0]?.id?.videoId;
      if (videoId) setTrailerUrl(`https://www.youtube.com/embed/${videoId}`);
    } catch (error) {
      console.error("Error fetching trailer:", error);
    }
  };

  // When "Watch Trailer" clicked
  const handleWatchTrailer = () => {
    if (!trailerUrl && movie?.Title) {
      fetchTrailer(movie.Title);
    }
    setShowTrailer(true);
  };

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white text-xl">
        Loading movie details...
      </div>
    );
  }

  // Format runtime (e.g., 142 min → 2hr 22min)
  const totalMinutes = parseInt(movie.Runtime) || 0;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const formattedRuntime = `${hours}hr ${minutes}min`;

  return (
    <section className="min-h-screen bg-gray-900 text-white p-6 md:p-10">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
        {/* Movie Poster */}
        <div className="flex-shrink-0">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full md:w-80 rounded-2xl shadow-2xl border border-gray-800"
          />
        </div>

        {/* Movie Info */}
        <div className="flex-1 space-y-5">
          <h1 className="text-3xl md:text-4xl font-bold">{movie.Title}</h1>
          <p className="text-gray-400">{movie.Type?.toUpperCase()} • {movie.Year}</p>

          <div className="flex flex-wrap gap-3 text-sm text-gray-300">
            <span className="px-3 py-1 bg-gray-800 rounded-full">🎭 {movie.Genre}</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full">⭐ {movie.imdbRating}</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full">⏱️ {formattedRuntime}</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full">🏆 {movie.Awards}</span>
          </div>

          {/* Plot */}
          <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>

          {/* Other Details */}
          <div className="grid md:grid-cols-2 gap-4 text-gray-400">
            <p><span className="font-semibold text-gray-200">Actors:</span> {movie.Actors}</p>
            <p><span className="font-semibold text-gray-200">Box Office:</span> {movie.BoxOffice}</p>
            <p><span className="font-semibold text-gray-200">Runtime:</span> {movie.Runtime}</p>
            <p><span className="font-semibold text-gray-200">Genre:</span> {movie.Genre}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleWatchTrailer}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition"
            >
              Watch Trailer
            </button>

            <NavLink
              to="/"
              className="border border-gray-600 text-gray-300 px-6 py-2 rounded-full hover:bg-gray-800 transition"
            >
              ⬅ Back to Movies
            </NavLink>
          </div>
        </div>
      </div>

      {/* Trailer Section */}
      {showTrailer && trailerUrl && (
        <div className="mt-12 flex justify-center">
          <iframe
            width="100%"
            height="480"
            src={trailerUrl}
            title="YouTube Trailer"
            className="max-w-4xl rounded-2xl shadow-2xl"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </section>
  );
};
