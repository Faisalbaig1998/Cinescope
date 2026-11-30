import { useState } from "react";
import type { MovieCredits } from "../../../types/movie";
import { UserRound } from "lucide-react";

interface CastSectionProps {
  credits: MovieCredits;
}

function CastSection({ credits }: CastSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const director = credits.crew.find((member) => member.job === "Director");

  const visibleCast = showAll ? credits.cast : credits.cast.slice(0, 10);
  // throw new Error("Testing Cast Boundary");
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Cast & Crew</h2>

      {director && (
        <p className="text-zinc-400 mb-6">
          Director: <span className="text-white">{director.name}</span>
        </p>
      )}

      <div className="flex flex-wrap gap-5">
        {visibleCast.map((actor) => (
          <div
            key={actor.id}
            className="flex-shrink-0 w-40 sm:w-44 overflow-hidden bg-zinc-900 rounded-xl transition-transform duration-300 hover:-translate-y-1"
          >
            {actor.profile_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                alt={actor.name}
                className="w-full h-56 object-cover"
              />
            ) : (
              <div className="w-full h-56 flex items-center justify-center bg-zinc-800">
                <UserRound size={48} className="text-zinc-500" />
              </div>
            )}

            <div className="p-3">
              <h3 className="font-semibold truncate">{actor.name}</h3>

              <p className="text-sm text-zinc-400 mt-1 truncate">
                {actor.character}
              </p>
            </div>
          </div>
        ))}
      </div>

      {credits.cast.length > 10 && (
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-6 px-5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition text-white font-medium"
        >
          {showAll ? "Show Less" : "View All Cast"}
        </button>
      )}
    </section>
  );
}

export default CastSection;
