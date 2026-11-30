import { memo } from "react";
import type { Movie } from "../../../types/movie";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import useWatchlistStore from "../../../store/watchlistStore";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const isSaved = useWatchlistStore((state) =>
    state.watchlist.some((item) => item.id === movie.id),
  );

  const toggleWatchlist = useWatchlistStore((state) => state.toggleWatchlist);
  console.log("MovieCard rendered:", movie.title);

  return (
    <Link to={`/movie/${movie.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-zinc-800">
        {posterUrl ? (
          <>
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover transition duration-300 group-hover:scale-105"
            />

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWatchlist(movie);
              }}
              className="absolute top-3 left-3 bg-black/80 p-2 rounded-full"
              aria-label="Toggle watchlist"
            >
              <Heart
                size={18}
                className={isSaved ? "text-red-500 fill-red-500" : "text-white"}
              />
            </button>
          </>
        ) : (
          <div className="w-full aspect-[2/3] flex items-center justify-center text-zinc-500">
            No Poster
          </div>
        )}
      </div>

      <div className="mt-3">
        <h3 className="font-semibold text-white truncate group-hover:text-amber-400 transition">
          {movie.title}
        </h3>

        <p className="text-sm text-zinc-500 mt-1">
          {movie.release_date.slice(0, 4)}
        </p>
      </div>
    </Link>
  );
}

export default memo(MovieCard);
