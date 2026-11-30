import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Movie } from "../types/movie";

interface WatchlistState {
  watchlist: Movie[];
  toggleWatchlist: (movie: Movie) => void;
}

const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchlist: [],

      toggleWatchlist: (movie) =>
        set((state) => {
          const alreadySaved = state.watchlist.some(
            (item) => item.id === movie.id,
          );

          if (alreadySaved) {
            return {
              watchlist: state.watchlist.filter((item) => item.id !== movie.id),
            };
          }

          return {
            watchlist: [...state.watchlist, movie],
          };
        }),
    }),
    {
      name: "cinescope-watchlist",
    },
  ),
);

export default useWatchlistStore;
