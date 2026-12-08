import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useMovies from "../hooks/useMovies";
import PageSkeleton from "../components/movies/PageSkeleton";
import CategoryCard from "../components/movies/CategoryCard";
import {
  buildCards,
  getKindTitle,
  isValidKind,
  removeShows,
} from "../utils/categoryHelpers";

export default function CategoryListPage() {
  const params = useParams();
  const kind = params.kind;
  const { movies, loading } = useMovies();

  if (loading) return <PageSkeleton />;

  if (!isValidKind(kind)) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">Category not found.</p>
    );
  }

  const cards = buildCards(removeShows(movies), kind);

  let content = <p className="text-muted">Nothing to show here yet.</p>;
  if (cards.length > 0) {
    content = (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {cards.map((card) => (
          <CategoryCard key={card.kind + card.name} card={card} fluid />
        ))}
      </div>
    );
  }

  return (
    <main className="px-6 pt-28 md:px-14">
      <Link
        to="/categories"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to Categories
      </Link>

      <h1 className="mb-8 text-2xl font-bold md:text-3xl">
        {getKindTitle(kind)}
      </h1>
      {content}
    </main>
  );
}