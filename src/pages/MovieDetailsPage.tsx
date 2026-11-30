import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getMovieDetails,
  getMovieCredits,
  getSimilarMovies,
  getMovieVideos,
} from "../services/tmdb";

import type {
  Movie,
  MovieDetails,
  MovieCredits,
  MovieVideo,
} from "../types/movie";

import { Star, Calendar, Clock } from "lucide-react";

import { movieDetails } from "../features/movies/data/movieDetails";
import CastSection from "../features/movies/components/CastSection";
import CastSkeleton from "../features/movies/components/CastSkeleton";
import MovieGridSkeleton from "../features/movies/components/MovieGridSkeleton";
import MovieGrid from "../features/movies/components/MovieGrid";
import ErrorMessage from "../components/common/ErrorMessage";
import ErrorBoundary from "../components/common/ErrorBoundary";

function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cast states
  const [creditsLoading, setCreditsLoading] = useState(true);
  const [credits, setCredits] = useState<MovieCredits | null>(null);
  const [creditsError, setCreditsError] = useState<string | null>(null);
  const [castRetryCount, setCastRetryCount] = useState(0);

  // Similar Movies states
  const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);
  const [similarLoading, setSimilarLoading] = useState(true);
  const [similarError, setSimilarError] = useState<string | null>(null);
  const [similarRetryCount, setSimilarRetryCount] = useState(0);

  // Videos states
  const [videos, setVideos] = useState<MovieVideo[]>([]);
  const [videosLoading, setVideosLoading] = useState(true);

  const [videosError, setVideosError] = useState<string | null>(null);
  const [videosRetryCount, setVideosRetryCount] = useState(0);
  // Main page retry
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  // Cast retry
  const handleCastRetry = () => {
    setCastRetryCount((prev) => prev + 1);
  };

  // Similar Movies retry
  const handleSimilarRetry = () => {
    setSimilarRetryCount((prev) => prev + 1);
  };

  const handleVideosRetry = () => {
    setVideosRetryCount((prev) => prev + 1);
  };

  // Main Movie Details and Videos
  useEffect(() => {
    let ignore = false;

    const fetchMovie = async () => {
      setLoading(true);
      setVideosLoading(true);
      setError(null);

      setMovie(null);
      setVideos([]);

      try {
        // Validate movie ID
        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
          throw new Error("Invalid movie ID.");
        }

        const movieId = Number(id);

        // Fetch movie details
        let data: MovieDetails;

        try {
          data = await getMovieDetails(movieId);
        } catch {
          const mockMovie = movieDetails.find((item) => item.id === movieId);

          if (!mockMovie) {
            throw new Error("Movie not found in local data.");
          }

          data = mockMovie;
        }

        if (ignore) return;
        // throw new Error("Checking purpose.");
        setMovie(data);

        // Fetch Videos independently
      } catch (error) {
        if (!ignore) {
          setError(
            error instanceof Error ? error.message : "Something went wrong.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchMovie();

    return () => {
      ignore = true;
    };
  }, [id, retryCount]);

  // Current movie ID
  const movieId = movie?.id;

  useEffect(() => {
    if (!movieId) return;

    let ignore = false;

    const fetchVideos = async () => {
      setVideosLoading(true);
      setVideosError(null);

      try {
        // throw new Error("Checking purpose.");
        const data = await getMovieVideos(movieId);
        if (!ignore) {
          setVideos(data);
        }
      } catch (error) {
        if (!ignore) {
          setVideosError(
            error instanceof Error ? error.message : "Unable to load trailer.",
          );
        }
      } finally {
        if (!ignore) {
          setVideosLoading(false);
        }
      }
    };

    fetchVideos();

    return () => {
      ignore = true;
    };
  }, [movieId, videosRetryCount]);

  // Cast API with independent retry
  useEffect(() => {
    if (!movieId) return;

    let ignore = false;

    const fetchCredits = async () => {
      setCreditsLoading(true);
      setCreditsError(null);
      setCredits(null);

      try {
        const data = await getMovieCredits(movieId);

        if (!ignore) {
          setCredits(data);
        }
      } catch (error) {
        if (!ignore) {
          setCreditsError(
            error instanceof Error
              ? error.message
              : "Unable to load cast information.",
          );
        }
      } finally {
        if (!ignore) {
          setCreditsLoading(false);
        }
      }
    };

    fetchCredits();

    return () => {
      ignore = true;
    };
  }, [movieId, castRetryCount]);

  // Similar Movies API with independent retry
  useEffect(() => {
    if (!movieId) return;

    let ignore = false;
    const fetchSimilarMovies = async () => {
      setSimilarLoading(true);
      setSimilarError(null);
      setSimilarMovies([]);

      try {
        // throw new Error("Checking purpose.");
        const data = await getSimilarMovies(movieId);

        if (!ignore) {
          setSimilarMovies(data.results);
        }
      } catch (error) {
        if (!ignore) {
          setSimilarError(
            error instanceof Error
              ? error.message
              : "Unable to load similar movies.",
          );
        }
      } finally {
        if (!ignore) {
          setSimilarLoading(false);
        }
      }
    };

    fetchSimilarMovies();

    return () => {
      ignore = true;
    };
  }, [movieId, similarRetryCount]);

  // Find official YouTube trailer
  const trailer = videos.find(
    (video) =>
      video.site === "YouTube" &&
      video.type === "Trailer" &&
      video.official === true,
  );

  // Loading state
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-zinc-400">
        Loading movie details...
      </div>
    );
  }

  // Error state
  if (error || !movie) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <ErrorMessage
          message={error || "Movie not found."}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Movie Details */}
      <div className="relative min-h-[450px] rounded-2xl overflow-hidden">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt={movie.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent" />

        <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center md:items-end p-8 md:p-12 min-h-[450px]">
          {posterUrl && (
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-52 rounded-xl shadow-2xl"
            />
          )}

          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold">{movie.title}</h1>

            <div className="flex flex-wrap gap-5 mt-5 text-zinc-300">
              <span className="flex items-center gap-2">
                <Star size={18} className="text-amber-400 fill-amber-400" />
                {movie.vote_average.toFixed(1)}
              </span>

              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {movie.release_date?.slice(0, 4) || "Unknown"}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={18} />
                {movie.runtime ? `${movie.runtime} min` : "Runtime unavailable"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-5">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-zinc-800 rounded-full text-sm text-zinc-200"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <h2 className="text-xl font-semibold mt-7 mb-2">Overview</h2>

            <p className="text-zinc-300 leading-relaxed">
              {movie.overview || "No overview available."}
            </p>
          </div>
        </div>
      </div>

      {/* Official Trailer */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Official Trailer</h2>

        {videosLoading ? (
          <p className="text-zinc-400">Loading trailer...</p>
        ) : videosError ? (
          <ErrorMessage message={videosError} onRetry={handleVideosRetry} />
        ) : trailer ? (
          <div className="aspect-video overflow-hidden rounded-xl bg-zinc-900">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`${movie.title} official trailer`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : (
          <p className="text-zinc-400">
            Official trailer is currently unavailable.
          </p>
        )}
      </section>

      {/* Cast Section */}
      {creditsLoading ? (
        <CastSkeleton />
      ) : creditsError ? (
        <div className="mt-12">
          <ErrorMessage message={creditsError} onRetry={handleCastRetry} />
        </div>
      ) : credits ? (
        <ErrorBoundary
          fallback={(reset) => (
            <div className="mt-12 text-center text-zinc-400">
              <p>Unable to display cast information.</p>
              <button
                onClick={reset}
                className="mt-3 text-amber-400 hover:text-amber-300"
              >
                Try Again
              </button>
            </div>
          )}
        >
          <CastSection credits={credits} />
        </ErrorBoundary>
      ) : (
        <p className="mt-12 text-zinc-400">
          Cast information is currently unavailable.
        </p>
      )}

      {/* Similar Movies Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Similar Movies</h2>

        {similarLoading ? (
          <MovieGridSkeleton />
        ) : similarError ? (
          <ErrorMessage message={similarError} onRetry={handleSimilarRetry} />
        ) : similarMovies.length > 0 ? (
          <ErrorBoundary
            fallback={(reset) => (
              <div className="text-center text-zinc-400 py-8">
                <p>Unable to display similar movies.</p>
                <button
                  onClick={reset}
                  className="mt-3 text-amber-400 hover:text-amber-300"
                >
                  Try Again
                </button>
              </div>
            )}
          >
            <MovieGrid movies={similarMovies} />
          </ErrorBoundary>
        ) : (
          <p className="text-zinc-400">
            Similar movies are currently unavailable.
          </p>
        )}
      </section>
    </section>
  );
}

export default MovieDetailsPage;
