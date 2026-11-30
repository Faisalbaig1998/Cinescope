import type { Movie } from "../../../types/movie";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

interface HeroSectionProps {
  movie: Movie;
}

function HeroSection({ movie }: HeroSectionProps) {
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  return (
    <section className="relative min-h-[500px] overflow-hidden rounded-2xl">
      {backdropUrl && (
        <img
          src={backdropUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent"></div>

      <div className="relative z-10 max-w-2xl p-12 flex flex-col justify-center min-h-[500px]">
        <p className="text-amber-400 font-semibold tracking-widest text-sm">
          FEATURED MOVIE
        </p>

        <h1 className="text-5xl font-bold mt-4">{movie.title}</h1>

        <p className="text-zinc-300 mt-5 leading-relaxed">{movie.overview}</p>

        <div className="flex items-center gap-4 mt-6">
          <span className="flex items-center gap-2">
            <Star className="text-amber-400 fill-amber-400" size={18} />
            {movie.vote_average.toFixed(1)}
          </span>

          <span className="text-zinc-400">
            {movie.release_date.slice(0, 4)}
          </span>
        </div>

        <Link
          to={`/movie/${movie.id}`}
          className="mt-8 bg-amber-400 text-black font-semibold px-6 py-3 rounded-lg w-fit hover:bg-amber-300 transition"
        >
          View Details
        </Link>
      </div>
    </section>
  );
}

export default HeroSection;
