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

  useEffect(() => {
    if (paused || movies.length < 2) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused, movies.length, index]);

  if (!movies.length) return null;

  const activeIndex = index % movies.length;
  const movie = movies[activeIndex];
  const saved = has(movie.id);

  const stop = (handler) => (event) => {
    event.stopPropagation();
    handler();
  };

  return (
    <section
      className="relative h-[85vh] min-h-[540px] w-full cursor-pointer overflow-hidden bg-black"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => openMovie(movie)}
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
            {movie.genres.map((genre, i) => (
              <span
                key={genre}
                className={i > 0 ? "ml-3 border-l border-white/40 pl-3" : ""}
              >
                {genre}
              </span>
            ))}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={stop(() => openMovie(movie))}
              className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-background"
            >
              <Play size={18} fill="currentColor" />
              Play
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={stop(() => toggle(movie.id))}
              aria-label="Toggle watchlist"
              className="grid h-12 w-12 place-items-center rounded-lg border border-white/30 bg-black/40 text-white backdrop-blur"
            >
              {saved ? <Check size={20} /> : <Plus size={20} />}
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-24 right-14 hidden gap-2 md:flex">
        {movies.map((item, i) => (
          <button
            key={item.id}
            onClick={stop(() => setIndex(i))}
            aria-label={item.title}
            className={`h-14 w-24 overflow-hidden rounded-md transition ${
              i === activeIndex
                ? "scale-110 ring-2 ring-white"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={item.banner}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="absolute bottom-24 left-1/2 flex -translate-x-1/2 gap-2 md:hidden">
        {movies.map((item, i) => (
          <button
            key={item.id}
            onClick={stop(() => setIndex(i))}
            aria-label={item.title}
            className={`h-1.5 rounded-full transition-all ${
              i === activeIndex ? "w-6 bg-primary" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
