import MovieCardSkeleton from "./MovieCardSkeleton";

export default function CarouselSkeleton({ variant = "poster", count = 8 }) {
  return (
    <section className="py-3">
      <div className="mx-6 mb-3 h-6 w-48 animate-pulse rounded bg-foreground/10 md:mx-14" />
      <div className="no-scrollbar flex gap-3 overflow-hidden px-6 py-2 md:px-14">
        {Array.from({ length: count }, (_, index) =>
          variant === "wide" ? (
            <div key={index} className="w-64 shrink-0 sm:w-72">
              <div className="aspect-video animate-pulse rounded-xl bg-card ring-1 ring-line" />
              <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-foreground/10" />
              <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-foreground/10" />
            </div>
          ) : (
            <MovieCardSkeleton key={index} />
          ),
        )}
      </div>
    </section>
  );
}
