import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Play, Plus, X } from "lucide-react";
import { useMovieModal } from "../../context/MovieModalContext";
import { useWatchlist } from "../../context/WatchlistContext";
import useMovies from "../../hooks/useMovies";
import { getSimilarMovies } from "../../utils/movieSections";
import { getHeroMeta } from "../../utils/movieFormat";
import SmartImage from "../common/SmartImage";
import MovieGrid from "./MovieGrid";

const TABS = ["More Like This", "Details"];

function DetailRow({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-widest text-muted">{label}</dt>
      <dd className="mt-1 text-sm text-foreground">{value}</dd>
    </div>
  );
}

export default function MovieDetailModal() {
  const { selectedMovie, closeMovie } = useMovieModal();
  const { movies } = useMovies();
  const { has, toggle } = useWatchlist();
  const panelRef = useRef(null);
  const [tab, setTab] = useState(TABS[0]);
  const [previewState, setPreviewState] = useState("idle");

  const isOpen = Boolean(selectedMovie);
  const movieId = selectedMovie?.id;

  const similar = useMemo(
    () => (selectedMovie ? getSimilarMovies(selectedMovie, movies) : []),
    [selectedMovie, movies],
  );

  useEffect(() => {
    setTab(TABS[0]);
    setPreviewState("idle");
    panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [movieId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMovie();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeMovie]);

  const handlePlay = () => {
    setPreviewState(selectedMovie.previewUrl ? "playing" : "missing");
  };

  return createPortal(
    <AnimatePresence>
      {selectedMovie && (
        <motion.div
          key="movie-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeMovie}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
            className="no-scrollbar relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-background shadow-2xl ring-1 ring-line sm:rounded-2xl"
          >
            <div className="sticky top-0 z-20 flex h-0 justify-end">
              <button
                onClick={closeMovie}
                aria-label="Close"
                className="m-4 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {previewState === "playing" ? (
                <video
                  src={selectedMovie.previewUrl}
                  controls
                  autoPlay
                  onEnded={() => setPreviewState("idle")}
                  className="h-full w-full"
                />
              ) : (
                <>
                  <SmartImage
                    key={selectedMovie.id}
                    src={selectedMovie.banner}
                    alt={selectedMovie.title}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
                </>
              )}
            </div>

            <div
              className={`relative px-5 pb-8 sm:px-8 ${previewState === "playing" ? "pt-5" : "-mt-24"}`}
            >
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                {selectedMovie.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
                <span className="text-primary">
                  IMDb {selectedMovie.rating}
                </span>
                <span>{getHeroMeta(selectedMovie)}</span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {selectedMovie.genres.join(" • ")}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handlePlay}
                  className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-background"
                >
                  <Play size={18} fill="currentColor" />
                  Play 20s Preview
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => toggle(selectedMovie.id)}
                  aria-label="Toggle watchlist"
                  className="grid h-12 w-12 place-items-center rounded-lg border border-line bg-card text-foreground"
                >
                  {has(selectedMovie.id) ? (
                    <Check size={20} />
                  ) : (
                    <Plus size={20} />
                  )}
                </motion.button>
              </div>

              {previewState === "missing" && (
                <p className="mt-3 text-sm text-muted">
                  The preview clip for this title is not available yet.
                </p>
              )}

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/80">
                {selectedMovie.description}
              </p>

              <div className="mt-8 flex gap-6 border-b border-line">
                {TABS.map((name) => (
                  <button
                    key={name}
                    onClick={() => setTab(name)}
                    className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition ${
                      tab === name
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted hover:text-foreground"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                {tab === "More Like This" ? (
                  similar.length ? (
                    <MovieGrid
                      movies={similar}
                      preview={false}
                      columns="grid-cols-3 sm:grid-cols-4"
                    />
                  ) : (
                    <p className="text-sm text-muted">
                      No similar titles available yet.
                    </p>
                  )
                ) : (
                  <dl className="grid gap-5 sm:grid-cols-2">
                    <DetailRow
                      label="Director"
                      value={selectedMovie.director}
                    />
                    <DetailRow
                      label="Cast"
                      value={selectedMovie.cast.join(", ")}
                    />
                    <DetailRow
                      label="Languages"
                      value={selectedMovie.languages.join(", ")}
                    />
                    <DetailRow
                      label="Genres"
                      value={selectedMovie.genres.join(", ")}
                    />
                    <DetailRow
                      label="Certificate"
                      value={selectedMovie.certificate}
                    />
                    <DetailRow label="Released" value={selectedMovie.year} />
                  </dl>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
