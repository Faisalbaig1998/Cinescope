import { useCallback, useEffect, useState } from "react";
import { getDiscoverMovies, searchMovies } from "../services/tmdb";
import { useSearchParams } from "react-router-dom";
import type { Movie } from "../types/movie";
import MovieGridSkeleton from "../features/movies/components/MovieGridSkeleton";
import MovieGrid from "../features/movies/components/MovieGrid";
import SearchBar from "../components/common/SearchBar";
import ErrorMessage from "../components/common/ErrorMessage";

const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
];

function DiscoverPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setCurrentPage(1);
  };

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const prevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const nextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  // Fetch movies whenever filters, page or retry count changes
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let ignore = false;

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const searchTerm = searchQuery.trim();

        const data = searchTerm
          ? await searchMovies(searchTerm, currentPage)
          : await getDiscoverMovies(selectedGenre ?? undefined, currentPage);

        let results = data.results;

        // Apply genre filter to search results
        if (searchTerm && selectedGenre !== null) {
          results = results.filter((movie) =>
            movie.genre_ids.includes(selectedGenre),
          );
        }

        if (!ignore) {
          setMovies(results);
          setTotalPages(data.total_pages);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Failed to fetch movies:", error);

          setError(
            error instanceof Error ? error.message : "Something went wrong.",
          );

          setMovies([]);
          setTotalPages(1);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    if (searchQuery.trim() === "") {
      fetchMovies();
    } else {
      timeoutId = setTimeout(() => {
        fetchMovies();
      }, 500);
    }

    return () => {
      ignore = true;

      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [searchQuery, selectedGenre, currentPage, retryCount]);

  // Sync search query with URL parameters
  useEffect(() => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center">Discover Movies</h1>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Search movies..."
      />

      {/* Genre Filters */}
      <div className="flex flex-wrap gap-5 mt-6 justify-center">
        <button
          onClick={() => handleGenreChange(null)}
          className={`px-4 py-2 rounded-lg transition ${
            selectedGenre === null
              ? "bg-amber-400 text-black"
              : "bg-zinc-800 text-white hover:bg-amber-400 hover:text-black"
          }`}
        >
          All
        </button>

        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => handleGenreChange(genre.id)}
            className={`px-4 py-2 rounded-lg transition ${
              selectedGenre === genre.id
                ? "bg-amber-400 text-black"
                : "bg-zinc-800 text-white hover:bg-amber-400 hover:text-black"
            }`}
          >
            {genre.name}
          </button>
        ))}
      </div>

      {/* Movie Results */}
      {loading ? (
        <div className="mt-8">
          <MovieGridSkeleton />
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={handleRetry} />
      ) : movies.length === 0 ? (
        <p className="text-zinc-400 mt-8 text-center">
          No movies found. Try another search.
        </p>
      ) : (
        <div className="mt-8">
          <MovieGrid movies={movies} />
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          onClick={prevPage}
          disabled={loading || currentPage === 1}
          className="px-5 py-2 bg-zinc-800 rounded-lg disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-white">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={loading || currentPage === totalPages}
          className="px-5 py-2 bg-amber-400 text-black rounded-lg disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default DiscoverPage;
