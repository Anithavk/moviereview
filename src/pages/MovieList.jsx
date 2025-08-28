import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../handlers/ApiHandlers";

export default function MovieList() {
  const [query, setQuery] = useState("avengers");
  const [movies, setMovies] = useState([]);
  const [year, setYear] = useState("");

  useEffect(() => {
    getMovies(query)
      .then(setMovies)
      .catch(() => setMovies([]));
  }, [query]);

  const filtered = (movies || []).filter((m) =>
    year ? m.Year === year : true
  );
  function handleOnchange(e) {
    setYear(e.target.value);
    useEffect(() => {
      getMovieBySearch(query, year)
        .then(setMovies)
        .catch(() => setMovies([]));
    }, [query]);
  }
  return (
    <div className="flex flex-col gap-8 p-3">
      <div
        className="bg-gradient-to-r from-red-700 via-purple-800 to-black shadow-xl 
                  rounded-2xl p-6 flex flex-col md:flex-row gap-4 items-center"
      >
        <div className="flex flex-col md:flex-row gap-4 w-full p-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <input
              className="w-full px-4 md:pl-12 py-3 md:py-5 rounded-xl text-gray-900 text-lg md:text-2xl font-medium 
                 focus:outline-none focus:ring-4 focus:ring-yellow-400"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></span>
          </div>

          {/* Year Input */}
          <input
            className="w-full md:w-32 px-4 py-3 rounded-lg text-gray-900 text-lg 
               focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Year"
            value={year}
            onChange={(e) => handleOnchange(e)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {(filtered || []).map((m) => (
          <Link
            to={`/movies/${m.imdbID}`}
            key={m.imdbID}
            className="bg-white shadow rounded-lg p-3 hover:shadow-xl transition"
          >
            <img
              src={
                m.Poster !== "N/A"
                  ? m.Poster
                  : "https://via.placeholder.com/300"
              }
              alt={m.Title}
              className="w-full h-64 object-cover rounded"
            />
            <h2 className="font-semibold mt-2">{m.Title}</h2>
            <p className="text-sm text-gray-600">{m.Year}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
