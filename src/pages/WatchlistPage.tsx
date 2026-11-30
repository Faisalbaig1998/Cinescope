import useWatchlistStore from "../store/watchlistStore";
import MovieGrid from "../features/movies/components/MovieGrid";

function WatchlistPage() {
  const watchlist = useWatchlistStore((state) => state.watchlist);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">My Watchlist</h1>

      {watchlist.length > 0 ? (
        <MovieGrid movies={watchlist} />
      ) : (
        <p className="text-zinc-400">
          Your watchlist is empty. Start adding movies!
        </p>
      )}
    </section>
  );
}

export default WatchlistPage;
