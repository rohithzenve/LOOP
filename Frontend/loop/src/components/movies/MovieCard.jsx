import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useMovieModal } from "../../context/MovieModalContext";
import SmartImage from "../common/SmartImage";
import MovieHoverPreview, {
  PREVIEW_HEIGHT,
  PREVIEW_WIDTH,
} from "./MovieHoverPreview";

const OPEN_DELAY = 350;
const CLOSE_DELAY = 120;
const EDGE_GAP = 12;

export default function MovieCard({
  movie,
  topTen = false,
  fluid = false,
  preview = true,
}) {
  const { openMovie } = useMovieModal();
  const cardRef = useRef(null);
  const timer = useRef(null);
  const [position, setPosition] = useState(null);

  const openPreview = () => {
    if (!preview || !window.matchMedia("(hover: hover)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const rect = cardRef.current.getBoundingClientRect();
      const left = Math.min(
        Math.max(rect.left + rect.width / 2 - PREVIEW_WIDTH / 2, EDGE_GAP),
        window.innerWidth - PREVIEW_WIDTH - EDGE_GAP,
      );
      const top = Math.min(
        Math.max(rect.top + rect.height / 2 - PREVIEW_HEIGHT / 2, EDGE_GAP),
        window.innerHeight - PREVIEW_HEIGHT - EDGE_GAP,
      );
      setPosition({ left, top });
    }, OPEN_DELAY);
  };

  const closePreview = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPosition(null), CLOSE_DELAY);
  };

  const keepPreview = () => clearTimeout(timer.current);

  const handleSelect = () => {
    clearTimeout(timer.current);
    setPosition(null);
    openMovie(movie);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!position) return;
    const hide = () => setPosition(null);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", hide, { capture: true });
  }, [position]);

  return (
    <>
      <div
        ref={cardRef}
        onMouseEnter={openPreview}
        onMouseLeave={closePreview}
        onClick={handleSelect}
        className={
          fluid
            ? "w-full cursor-pointer"
            : "w-36 shrink-0 cursor-pointer snap-start sm:w-40 md:w-44"
        }
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl ring-1 ring-line">
          <SmartImage src={movie.poster} alt={movie.title} />
          {topTen && (
            <span className="absolute right-0 top-0 rounded-bl-lg bg-primary px-2 py-1 text-[10px] font-extrabold leading-3 text-background">
              TOP 10
            </span>
          )}
        </div>
      </div>

      {createPortal(
        <>
          <AnimatePresence>
            {position && (
              <motion.div
                key="hover-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none fixed inset-0 z-[55] bg-black/25 backdrop-blur-[2px]"
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {position && (
              <MovieHoverPreview
                movie={movie}
                position={position}
                onEnter={keepPreview}
                onLeave={closePreview}
                onSelect={handleSelect}
              />
            )}
          </AnimatePresence>
        </>,
        document.body,
      )}
    </>
  );
}
