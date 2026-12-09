import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useMovies from "../hooks/useMovies";
import MovieGrid from "../components/movies/MovieGrid";
import PageSkeleton from "../components/movies/PageSkeleton";
import {
  filterByCategory,
  isValidKind,
  removeShows,
} from "../utils/categoryHelpers";

const GRID_COLUMNS = "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6";

export default function CategoryMoviesPage() {
  const params = useParams();
  const kind = params.kind;
  const name = params.name;
  const { movies, loading } = useMovies();

  if (loading) return <PageSkeleton />;

  if (!isValidKind(kind)) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">Category not found.</p>
    );
  }

  const filtered = filterByCategory(removeShows(movies), kind, name);

  let content = <p className="text-muted">Nothing to show here yet.</p>;
  if (filtered.length > 0) {
    content = <MovieGrid movies={filtered} columns={GRID_COLUMNS} />;
  }

  return (
    <main className="px-6 pt-28 md:px-14">
      <Link
        to={"/categories/" + kind}
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back
      </Link>

      <h1 className="text-2xl font-bold md:text-3xl">{name + " Titles"}</h1>
      <p className="mb-6 mt-1 text-sm text-muted">
        {filtered.length + " titles"}
      </p>
      {content}
    </main>
  );
}