import MovieGrid from "./MovieGrid";

export default function SearchResults({ query, movies = [], loading, error }) {
  if (error) {
    return <p role="alert" className="text-sm text-red-400">{error}</p>;
  }

  if (loading) {
    return <p className="text-sm text-muted">Searching LOOP catalogue…</p>;
  }

  if (!query.trim()) {
    return (
      <p className="text-sm text-muted">
        Start typing to search movies and series.
      </p>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-card/40 px-6 py-12 text-center">
        <h2 className="text-lg font-semibold">No results found</h2>
        <p className="mt-2 text-sm text-muted">
          Try another title, actor, director or genre.
        </p>
      </div>
    );
  }

  return (
    <section aria-live="polite">
      <p className="mb-5 text-sm text-muted">
        {movies.length} {movies.length === 1 ? "result" : "results"}
      </p>
      <MovieGrid movies={movies} />
    </section>
  );
}
