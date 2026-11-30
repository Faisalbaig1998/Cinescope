import MovieGrid from "../features/movies/components/MovieGrid";
import HeroSection from "../features/movies/components/HeroSection";
import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/tmdb";
import type { Movie } from "../types/movie";

function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getPopularMovies();

      setMovies(data.results);
    } catch (err) {
      console.error("Failed to fetch movies:", err);
      setError("Failed to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // throw new Error("Testing Global Error Boundary");
    fetchMovies();
  }, []);

  const featuredMovie = movies[0];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold">
        Discover Your Next <span className="text-amber-400">Obsession.</span>
      </h1>

      <p className="text-zinc-400 mt-4">
        Explore movies, discover hidden gems and build your personal collection.
      </p>

      {featuredMovie && !loading && !error && (
        <HeroSection movie={featuredMovie} />
      )}

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Popular Movies</h2>

        {loading ? (
          <p className="text-zinc-400">Loading movies...</p>
        ) : error ? (
          <div className="flex flex-col items-start gap-3">
            <p className="text-red-400">{error}</p>

            <button
              onClick={fetchMovies}
              className="bg-amber-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-amber-300 transition"
            >
              Try Again
            </button>
          </div>
        ) : movies.length === 0 ? (
          <p className="text-zinc-400">No movies found.</p>
        ) : (
          <MovieGrid movies={movies} />
        )}
      </div>
    </section>
  );
}

export default HomePage;
