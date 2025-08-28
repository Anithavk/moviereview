import { Route, Routes, Link } from "react-router-dom";
import MovieList from "./pages/MovieList";
import MovieDetails from "./pages/MovieCard";
import "./App.css";

function App() {
  return (
    <div
      className="min-h-screen flex flex-col text-gray-900"
      style={{
        backgroundImage: `url('https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcw.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-black bg-opacity-70 flex flex-col flex-1">
        {/* Header */}
        <header className="bg-gray-900 bg-opacity-80 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link
              to="/"
              className="text-3xl md:text-3xl font-bold tracking-wide"
            >
              🎬 Movie Review
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-6xl mx-auto px-6 py-8 text-white">
          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 bg-opacity-80 text-gray-300 text-center py-4">
          <p>© {new Date().getFullYear()} Movie Review. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
