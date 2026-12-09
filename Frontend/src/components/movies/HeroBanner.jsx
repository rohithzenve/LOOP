import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Play, Plus } from "lucide-react";
import { useWatchlist } from "../../context/WatchlistContext";
import { useMovieModal } from "../../context/MovieModalContext";
import { getHeroMeta } from "../../utils/movieFormat";

const SLIDE_DURATION = 6000;

export default function HeroBanner({ movies }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const { has, toggle } = useWatchlist();
  const { selectedMovie, openMovie } = useMovieModal();

  const paused = hovered || Boolean(selectedMovie);

  let activeIndex = 0;
  if (movies.length > 0) {
    activeIndex = index % movies.length;
  }

  useEffect(() => {
    if (paused || movies.length < 2) {
      return;
    }

    const timer = setInterval(function () {
      const nextIndex = (activeIndex + 1) % movies.length;
      setIndex(nextIndex);
    }, SLIDE_DURATION);

    return function () {
      clearInterval(timer);
    };
  }, [paused, movies.length, activeIndex]);

  if (movies.length === 0) {
    return null;
  }

  const movie = movies[activeIndex];
  const saved = has(movie.id);

  function handleMouseEnter() {
    setHovered(true);
  }

  function handleMouseLeave() {
    setHovered(false);
  }

  function handleBannerClick() {
    openMovie(movie);
  }

  function handlePlayClick(event) {
    event.stopPropagation();
    openMovie(movie);
  }

  function handleWatchlistClick(event) {
    event.stopPropagation();
    toggle(movie.id);
  }

  let watchlistIcon = <Plus size={20} />;
  if (saved) {
    watchlistIcon = <Check size={20} />;
  }

  function renderGenre(genre, i) {
    let genreClass = "";
    if (i > 0) {
      genreClass = "ml-3 border-l border-white/40 pl-3";
    }

    return (
      <span key={genre} className={genreClass}>
        {genre}
      </span>
    );
  }

  function renderThumbnail(item, i) {
    let thumbClass = "h-14 w-24 overflow-hidden rounded-md transition ";
    if (i === activeIndex) {
      thumbClass += "scale-110 ring-2 ring-white";
    } else {
      thumbClass += "opacity-60 hover:opacity-100";
    }

    function handleThumbClick(event) {
      event.stopPropagation();
      setIndex(i);
    }

    return (
      <button
        key={item.id}
        onClick={handleThumbClick}
        aria-label={item.title}
        className={thumbClass}
      >
        <img
          src={item.banner}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </button>
    );
  }

  function renderDot(item, i) {
    let dotClass = "h-1.5 rounded-full transition-all ";
    if (i === activeIndex) {
      dotClass += "w-6 bg-primary";
    } else {
      dotClass += "w-1.5 bg-white/50";
    }

    function handleDotClick(event) {
      event.stopPropagation();
      setIndex(i);
    }

    return (
      <button
        key={item.id}
        onClick={handleDotClick}
        aria-label={item.title}
        className={dotClass}
      />
    );
  }

  return (
    <section
      className="relative h-[85vh] min-h-[540px] w-full cursor-pointer overflow-hidden bg-black"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleBannerClick}
    >
      <AnimatePresence>
        <motion.img
          key={movie.id}
          src={movie.banner}
          alt={movie.title}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-background to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end px-6 pb-28 text-white md:px-14 md:pb-24">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
            {movie.title}
          </h1>

          {movie.rating > 0 && (
            <p className="mt-3 text-sm font-semibold text-accent">
              IMDb {movie.rating}
            </p>
          )}

          <p className="mt-2 text-sm font-semibold md:text-base">
            {getHeroMeta(movie)}
          </p>

          <p className="mt-4 line-clamp-2 text-sm text-white/80 md:text-base">
            {movie.description}
          </p>

          <p className="mt-4 flex flex-wrap items-center text-sm font-semibold">
            {movie.genres.map(renderGenre)}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handlePlayClick}
              className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-background"
            >
              <Play size={18} fill="currentColor" />
              Play
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleWatchlistClick}
              aria-label="Toggle watchlist"
              className="grid h-12 w-12 place-items-center rounded-lg border border-white/30 bg-black/40 text-white backdrop-blur"
            >
              {watchlistIcon}
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-24 right-14 hidden gap-2 md:flex">
        {movies.map(renderThumbnail)}
      </div>

      <div className="absolute bottom-24 left-1/2 flex -translate-x-1/2 gap-2 md:hidden">
        {movies.map(renderDot)}
      </div>
    </section>
  );
}
