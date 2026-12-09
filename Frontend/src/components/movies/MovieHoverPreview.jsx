import { motion } from "framer-motion";
import { Check, ChevronDown, Play, Plus, Star } from "lucide-react";
import { useWatchlist } from "../../context/WatchlistContext";
import SmartImage from "../common/SmartImage";

export const PREVIEW_WIDTH = 320;
export const PREVIEW_HEIGHT = 370;

export default function MovieHoverPreview({
  movie,
  position,
  onEnter,
  onLeave,
  onSelect,
}) {
  const { has, toggle } = useWatchlist();
  const saved = has(movie.id);

  function handleWatchlistClick() {
    toggle(movie.id);
  }

  let watchlistIcon = <Plus size={18} />;
  if (saved) {
    watchlistIcon = <Check size={18} />;
  }

  const genreText = movie.genres.slice(0, 3).join(" • ");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      style={{ left: position.left, top: position.top, width: PREVIEW_WIDTH }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="fixed z-[60] overflow-hidden rounded-2xl bg-card shadow-2xl shadow-black/60 ring-1 ring-primary/40"
    >
      <button
        onClick={onSelect}
        className="relative block aspect-video w-full overflow-hidden"
      >
        <SmartImage src={movie.banner} alt={movie.title} />
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent" />
        <h3 className="absolute inset-x-4 bottom-3 truncate text-left text-lg font-black uppercase tracking-wide text-foreground">
          {movie.title}
        </h3>
      </button>

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={onSelect}
            aria-label="Play"
            className="grid h-10 w-10 place-items-center rounded-full bg-primary text-background"
          >
            <Play size={18} fill="currentColor" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleWatchlistClick}
            aria-label="Toggle watchlist"
            className="grid h-10 w-10 place-items-center rounded-full border border-foreground/30 text-foreground transition hover:border-primary hover:text-primary"
          >
            {watchlistIcon}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={onSelect}
            aria-label="More details"
            className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-foreground/30 text-foreground transition hover:border-primary hover:text-primary"
          >
            <ChevronDown size={18} />
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {movie.rating > 0 && (
            <span className="flex items-center gap-1 font-bold text-primary">
              <Star size={12} fill="currentColor" />
              {movie.rating}
            </span>
          )}
          <span className="rounded border border-foreground/40 px-1.5 py-px font-semibold text-foreground">
            {movie.certificate}
          </span>
          {movie.year && <span className="text-muted">{movie.year}</span>}
          {movie.duration && (
            <span className="text-muted">{movie.duration}</span>
          )}
        </div>

        <p className="text-xs font-medium text-foreground">{genreText}</p>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted">
          {movie.description}
        </p>
      </div>
    </motion.div>
  );
}
