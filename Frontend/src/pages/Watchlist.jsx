import { Bookmark, Clapperboard, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import useMovies from "../hooks/useMovies";
import { useWatchlist } from "../context/WatchlistContext";
import { useProfile } from "../context/ProfileContext";
import MovieGrid from "../components/movies/MovieGrid";

export default function Watchlist() {
  const { movies, loading } = useMovies();
  const { ids, toggle } = useWatchlist();
  const { activeProfile } = useProfile();

  const savedMovies = ids
    .map((id) => movies.find((movie) => String(movie.id) === String(id)))
    .filter(Boolean);

  function clearWatchlist() {
    savedMovies.forEach((movie) => toggle(movie.id));
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] px-5 pb-32 pt-28 sm:px-8 md:px-14">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            My Watchlist
          </h1>
          <p className="mt-3 text-sm text-muted">
            {activeProfile
              ? `Saved for ${activeProfile.name}`
              : "Your saved movies and series"}
          </p>
        </div>
        {savedMovies.length > 0 && (
          <button
            onClick={clearWatchlist}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm text-muted transition hover:border-red-400/40 hover:text-red-300"
          >
            <Trash2 size={16} /> Clear watchlist
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-sm text-muted">Loading your watchlist…</p>
      ) : savedMovies.length > 0 ? (
        <>
          <div className="mb-5 flex items-center gap-2 text-sm text-muted">
            <Bookmark size={16} className="text-primary" />
            {savedMovies.length} saved{" "}
            {savedMovies.length === 1 ? "title" : "titles"}
          </div>
          <MovieGrid movies={savedMovies} preview={false} />
        </>
      ) : (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-card/30 px-6 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Bookmark size={30} />
          </div>
          <h2 className="mt-6 text-xl font-bold">Your watchlist is waiting</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">
            Save movies and series using the bookmark button. They will appear
            here for this profile.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-background transition hover:brightness-110"
          >
            <Clapperboard size={17} /> Explore titles
          </Link>
        </div>
      )}
    </main>
  );
}
