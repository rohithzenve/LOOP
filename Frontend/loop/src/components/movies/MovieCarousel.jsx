import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import ScrollRow from "../common/ScrollRow";
import MovieCard from "./MovieCard";

const INITIAL_COUNT = 12;
const EXPANDED_COUNT = 35;

function ShowMoreTile({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="grid aspect-[2/3] w-36 shrink-0 snap-start place-items-center rounded-xl border border-dashed border-line text-muted transition hover:border-primary hover:text-primary sm:w-40 md:w-44"
    >
      <span className="flex flex-col items-center gap-2 text-sm font-medium">
        <span className="grid h-12 w-12 place-items-center rounded-full border border-current">
          <ArrowRight size={22} />
        </span>
        Show more
      </span>
    </button>
  );
}

export default function MovieCarousel({
  title,
  movies,
  topTen = false,
  viewAllTo,
}) {
  const [expanded, setExpanded] = useState(false);

  if (movies.length === 0) {
    return null;
  }

  let maxItems = INITIAL_COUNT;
  if (expanded) {
    maxItems = EXPANDED_COUNT;
  }

  const visibleMovies = movies.slice(0, maxItems);
  const canExpand = !expanded && movies.length > INITIAL_COUNT;

  let totalRowItems = visibleMovies.length;
  if (canExpand) {
    totalRowItems += 1;
  }

  function handleShowMore() {
    setExpanded(true);
  }

  function renderMovieCard(movie) {
    return <MovieCard key={movie.id} movie={movie} topTen={topTen} />;
  }

  return (
    <section className="py-3">
      <div className="mb-1 flex items-center justify-between px-6 md:px-14">
        <h2 className="text-lg font-semibold md:text-xl">{title}</h2>
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="group flex items-center gap-1 text-sm font-medium text-muted transition hover:text-primary"
          >
            View All
            <ChevronRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>

      <ScrollRow itemCount={totalRowItems}>
        {visibleMovies.map(renderMovieCard)}
        {canExpand && <ShowMoreTile onClick={handleShowMore} />}
      </ScrollRow>
    </section>
  );
}
