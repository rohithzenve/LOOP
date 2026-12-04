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

function calculatePreviewPosition(cardElement) {
  const rect = cardElement.getBoundingClientRect();

  const centerX = rect.left + rect.width / 2;
  let left = centerX - PREVIEW_WIDTH / 2;
  const maxLeft = window.innerWidth - PREVIEW_WIDTH - EDGE_GAP;

  if (left < EDGE_GAP) {
    left = EDGE_GAP;
  }
  if (left > maxLeft) {
    left = maxLeft;
  }

  const centerY = rect.top + rect.height / 2;
  let top = centerY - PREVIEW_HEIGHT / 2;
  const maxTop = window.innerHeight - PREVIEW_HEIGHT - EDGE_GAP;

  if (top < EDGE_GAP) {
    top = EDGE_GAP;
  }
  if (top > maxTop) {
    top = maxTop;
  }

  return { left, top };
}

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

  function openPreview() {
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!preview || !canHover) {
      return;
    }

    clearTimeout(timer.current);
    timer.current = setTimeout(function () {
      if (!cardRef.current) {
        return;
      }
      const nextPosition = calculatePreviewPosition(cardRef.current);
      setPosition(nextPosition);
    }, OPEN_DELAY);
  }

  function closePreview() {
    clearTimeout(timer.current);
    timer.current = setTimeout(function () {
      setPosition(null);
    }, CLOSE_DELAY);
  }

  function keepPreview() {
    clearTimeout(timer.current);
  }

  function handleSelect() {
    clearTimeout(timer.current);
    setPosition(null);
    openMovie(movie);
  }

  useEffect(() => {
    return function () {
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!position) {
      return;
    }

    function hidePreview() {
      setPosition(null);
    }

    window.addEventListener("scroll", hidePreview, {
      passive: true,
      capture: true,
    });

    return function () {
      window.removeEventListener("scroll", hidePreview, { capture: true });
    };
  }, [position]);

  let cardClass = "w-36 shrink-0 cursor-pointer snap-start sm:w-40 md:w-44";
  if (fluid) {
    cardClass = "w-full cursor-pointer";
  }

  return (
    <>
      <div
        ref={cardRef}
        onMouseEnter={openPreview}
        onMouseLeave={closePreview}
        onClick={handleSelect}
        className={cardClass}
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
