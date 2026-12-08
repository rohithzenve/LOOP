import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useMovies from "../hooks/useMovies";
import PageSkeleton from "../components/movies/PageSkeleton";
import CategoryCard from "../components/movies/CategoryCard";
import {
  buildCards,
  categoryPath,
  getKindTitle,
  removeShows,
} from "../utils/categoryHelpers";

function ArrowButton({ direction, onClick }) {
  let position = "left-0";
  let icon = <ChevronLeft size={22} />;
  let label = "Scroll left";

  if (direction === "right") {
    position = "right-0";
    icon = <ChevronRight size={22} />;
    label = "Scroll right";
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={
        "absolute top-1/2 z-10 -mt-4 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-card/90 text-foreground opacity-0 shadow-lg backdrop-blur transition duration-300 hover:bg-primary hover:text-background focus-visible:opacity-100 group-hover/row:opacity-100 " +
        position
      }
    >
      {icon}
    </button>
  );
}

function CategoryRow({ kind, cards }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  function updateArrows() {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  }

  useEffect(
    function () {
      updateArrows();
      window.addEventListener("resize", updateArrows);

      return function () {
        window.removeEventListener("resize", updateArrows);
      };
    },
    [cards]
  );

  function scrollRow(direction) {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  if (cards.length === 0) {
    return null;
  }

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold md:text-2xl">{getKindTitle(kind)}</h2>
        <Link
          to={categoryPath(kind)}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-accent"
        >
          View All
          <ChevronRight size={16} />
        </Link>
      </div>

      <div className="group/row relative">
        {canScrollLeft && (
          <ArrowButton direction="left" onClick={() => scrollRow(-1)} />
        )}

        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="no-scrollbar flex gap-4 overflow-x-auto pb-4"
        >
          {cards.map((card) => (
            <CategoryCard key={card.kind + card.name} card={card} />
          ))}
        </div>

        {canScrollRight && (
          <ArrowButton direction="right" onClick={() => scrollRow(1)} />
        )}
      </div>
    </section>
  );
}

export default function CategoriesPage() {
  const { movies, loading } = useMovies();

  if (loading) return <PageSkeleton />;

  const titles = removeShows(movies);

  if (titles.length === 0) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">No titles available yet.</p>
    );
  }

  const languageCards = buildCards(titles, "languages");
  const genreCards = buildCards(titles, "genres");

  return (
    <main className="px-6 pt-28 md:px-14">
      <h1 className="mb-8 text-2xl font-bold md:text-3xl">Categories</h1>
      <CategoryRow kind="languages" cards={languageCards} />
      <CategoryRow kind="genres" cards={genreCards} />
    </main>
  );
}