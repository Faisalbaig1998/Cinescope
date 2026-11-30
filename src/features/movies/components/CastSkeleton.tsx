function CastSkeleton() {
  return (
    <section className="mt-12">
      <div className="h-8 w-40 bg-zinc-800 rounded animate-pulse mb-6" />

      <div className="flex gap-5 overflow-hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-40 sm:w-44 bg-zinc-900 rounded-xl overflow-hidden"
          >
            {/* Actor image placeholder */}
            <div className="w-full h-56 bg-zinc-800 animate-pulse" />

            {/* Actor name placeholder */}
            <div className="p-3 space-y-3">
              <div className="h-4 w-28 bg-zinc-800 rounded animate-pulse" />

              {/* Character name placeholder */}
              <div className="h-3 w-20 bg-zinc-800 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CastSkeleton;
