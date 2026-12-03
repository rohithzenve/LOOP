import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useMovies from "../hooks/useMovies";
import MovieGrid from "../components/movies/MovieGrid";
import MovieCardSkeleton from "../components/movies/MovieCardSkeleton";
import { getCollection } from "../utils/movieSections";

const GRID_COLUMNS = "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6";

export default function BrowsePage() {
  const { collection: key } = useParams();
  const { movies, loading } = useMovies();

  const collection = useMemo(() => getCollection(key, movies), [key, movies]);

  return (
    <main className="px-6 pt-28 md:px-14">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      {loading ? (
        <>
          <div className="mb-6 h-8 w-56 animate-pulse rounded bg-foreground/10" />
          <div
            className={`grid gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 ${GRID_COLUMNS}`}
          >
            {Array.from({ length: 18 }, (_, index) => (
              <MovieCardSkeleton key={index} fluid />
            ))}
          </div>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold md:text-3xl">{collection.title}</h1>
          <p className="mb-6 mt-1 text-sm text-muted">
            {collection.movies.length} titles
          </p>
          {collection.movies.length ? (
            <MovieGrid movies={collection.movies} columns={GRID_COLUMNS} />
          ) : (
            <p className="text-muted">Nothing to show here yet.</p>
          )}
        </>
      )}
    </main>
  );
}
