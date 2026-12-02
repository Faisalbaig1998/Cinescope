import type { Movie } from "../../../types/movie";
import MovieCard from "./MovieCard";
import { memo } from "react";

interface MovieGridProps {
  movies: Movie[];
}

const MovieGrid = memo(({ movies }: MovieGridProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {movies.map((movie) => {
        return <MovieCard key={movie.id} movie={movie} />;
      })}
    </div>
  );
});

export default MovieGrid;
