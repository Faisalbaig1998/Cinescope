function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          {/* Poster Placeholder */}
          <div className="aspect-[2/3] bg-zinc-800 rounded-xl" />

          {/* Movie Title Placeholder */}
          <div className="h-4 w-3/4 bg-zinc-800 rounded mt-3" />

          {/* Rating Placeholder */}
          <div className="h-3 w-1/3 bg-zinc-800 rounded mt-2" />
        </div>
      ))}
    </div>
  );
}

export default MovieGridSkeleton;
