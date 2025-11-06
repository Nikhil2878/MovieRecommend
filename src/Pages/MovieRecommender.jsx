import { useState } from "react";

const TMDB_API_KEY = "711f1b0317b31397945e8d96f494574b";

export const MovieRecommender = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [recommendations, setRecommendations] = useState([]);

  const handleAnswer = (key, value) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  const fetchMovies = async () => {
    const genreMap = {
      Action: 28,
      Adventure: 12,
      Animation: 16,
      Comedy: 35,
      Crime: 80,
      Documentary: 99,
      Drama: 18,
      Family: 10751,
      Fantasy: 14,
      Horror: 27,
      Music: 10402,
      Mystery: 9648,
      Romance: 10749,
      "Sci-Fi": 878,
      Thriller: 53,
      War: 10752,
      Western: 37,
    };

    const genreId = genreMap[answers.genre] || 28;
    const decadeStart = answers.decade ? parseInt(answers.decade) : 2010;
    const decadeEnd = decadeStart + 9;

    let url = `https://api.themoviedb.org/3/discover/${answers.type === "TV" ? "tv" : "movie"}?api_key=${TMDB_API_KEY}&language=${answers.language || "en-US"}&sort_by=popularity.desc&with_genres=${genreId}&page=1`;

    if (answers.decade) {
      url += `&primary_release_date.gte=${decadeStart}-01-01&primary_release_date.lte=${decadeEnd}-12-31`;
    }

    const res = await fetch(url);
    const data = await res.json();
    setRecommendations(data.results || []);
  };

  const restartQuiz = () => {
    setStep(1);
    setAnswers({});
    setRecommendations([]);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl max-w-xl w-full">
        {recommendations.length === 0 ? (
          <>
            {step === 1 && (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">🎬 What genre do you love?</h2>
                <div className="grid grid-cols-2 gap-3">
                  {["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi"].map((g) => (
                    <button
                      key={g}
                      onClick={() => handleAnswer("genre", g)}
                      className="bg-red-600 hover:bg-red-700 rounded-full py-2 px-4"
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">📅 Which decade do you prefer?</h2>
                <div className="grid grid-cols-3 gap-3">
                  {["1980", "1990", "2000", "2010", "2020"].map((d) => (
                    <button
                      key={d}
                      onClick={() => handleAnswer("decade", d)}
                      className="bg-gray-800 hover:bg-gray-700 rounded-full py-2 px-4"
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">💫 What’s your mood today?</h2>
                <div className="grid grid-cols-2 gap-3">
                  {["Exciting", "Emotional", "Dark", "Feel-good"].map((m) => (
                    <button
                      key={m}
                      onClick={() => handleAnswer("mood", m)}
                      className="bg-purple-600 hover:bg-purple-700 rounded-full py-2 px-4"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">🌍 Choose your preferred language</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { code: "en", name: "English" },
                    { code: "hi", name: "Hindi" },
                    { code: "ja", name: "Japanese" },
                    { code: "ko", name: "Korean" },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleAnswer("language", lang.code)}
                      className="bg-blue-600 hover:bg-blue-700 rounded-full py-2 px-4"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">🎥 Do you want movies or TV shows?</h2>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => handleAnswer("type", "Movie")}
                    className="bg-green-600 hover:bg-green-700 rounded-full py-2 px-6"
                  >
                    Movies
                  </button>
                  <button
                    onClick={() => handleAnswer("type", "TV")}
                    className="bg-yellow-600 hover:bg-yellow-700 rounded-full py-2 px-6"
                  >
                    TV Shows
                  </button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="text-center">
                <h2 className="text-xl mb-6 font-semibold">Ready for your perfect picks?</h2>
                <button
                  onClick={fetchMovies}
                  className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-semibold"
                >
                  🎯 Get Recommendations
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold mb-4">🎬 Your Personalized Recommendations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {recommendations.slice(0, 6).map((movie) => (
                <div
                  key={movie.id}
                  className="bg-gray-800 p-2 rounded-xl shadow hover:scale-105 transition"
                >
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "https://via.placeholder.com/300x450?text=No+Image"
                    }
                    alt={movie.title || movie.name}
                    className="rounded-lg mb-2 h-48 object-cover"
                  />
                  <p className="text-sm font-medium">
                    {movie.title || movie.name}
                  </p>
                  <p className="text-gray-400 text-xs">{movie.release_date?.split("-")[0]}</p>
                </div>
              ))}
            </div>
            <button
              onClick={restartQuiz}
              className="mt-6 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-full"
            >
              🔁 Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
