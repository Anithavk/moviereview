import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import StarRating from "../components/Rating";
import { getMovieById } from "../handlers/ApiHandlers";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieById(id).then((data) => setMovie(data));
  }, [id]);

  if (!movie)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto bg-gray-900 rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-6">
        {/* Movie Poster */}
        <div className="md:w-1/3 flex-shrink-0">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="rounded-lg w-full h-auto"
          />
        </div>

        {/* Movie Info */}
        <div className="md:w-2/3 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{movie.Title}</h1>
          <p className="text-sm text-gray-400">
            {movie.Released} | {movie.Runtime} | {movie.Rated} | {movie.Year} |{" "}
            {movie.Genre}
          </p>

          <h2 className="font-semibold mt-2">Synopsis</h2>
          <p className="text-gray-200 leading-relaxed">{movie.Plot}</p>

          <p className="mt-2">
            <span className="font-semibold">Cast:</span> {movie.Actors}
          </p>

          <p className="mt-2">
            <span className="font-semibold">Your Rating:</span>{" "}
            <span className="text-yellow-400">
              <StarRating movieId={id} />
            </span>
          </p>

          <Link to="/" className="text-blue-400 hover:underline mt-4">
            &larr; Back
          </Link>
        </div>
      </div>
    </div>
  );
}
