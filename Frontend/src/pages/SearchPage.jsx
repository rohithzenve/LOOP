import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { searchMovies } from "../api/services/searchService";
import SearchResults from "../components/movies/SearchResults";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cleanQuery = query.trim();
    if (!cleanQuery) {
      return undefined;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setSearching(true);
      setError("");
      try {
        const data = await searchMovies(cleanQuery);
        if (!cancelled) setResults(data);
      } catch {
        if (!cancelled)
          setError("Please check the backend connection and try again.");
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  function clearSearch() {
    setQuery("");
    setResults([]);
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] px-5 pb-32 pt-28 sm:px-8 md:px-14">
      <div className="mb-8 max-w-3xl">
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
          Search
        </h1>
        <p className="mt-3 text-sm text-muted sm:text-base">
          Find movies and series by title, genre, cast, director or language.
        </p>
      </div>

      <div className="mb-9 flex max-w-3xl items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 shadow-lg shadow-black/10 focus-within:border-primary/60">
        <Search size={21} className="shrink-0 text-primary" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") clearSearch();
          }}
          placeholder="Search titles, genres, actors..."
          aria-label="Search movies and series"
          className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted"
        />
        {query && (
          <button
            onClick={clearSearch}
            aria-label="Clear search"
            className="rounded-full p-1.5 text-muted hover:bg-line hover:text-foreground"
          >
            <X size={18} />
          </button>
        )}
        {searching && <span className="text-xs text-muted">Searching…</span>}
      </div>

      <SearchResults
        query={query}
        movies={results}
        loading={searching}
        error={error}
      />
    </main>
  );
}
