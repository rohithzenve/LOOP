import useMovies from "../hooks/useMovies";
import HeroBanner from "../components/movies/HeroBanner";
import GenreRows from "../components/movies/GenreRows";
import PageSkeleton from "../components/movies/PageSkeleton";
import { getFeatured } from "../utils/movieSections";

export default function CategoriesPage() {
  const { movies, loading } = useMovies();

  if (loading) return <PageSkeleton />;

  if (movies.length === 0) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">No titles available yet.</p>
    );
  }

  return (
    <main>
      <HeroBanner movies={getFeatured(movies)} />
      <div className="relative z-10 -mt-12 space-y-2">
        <GenreRows movies={movies} max={12} minCount={1} />
      </div>
    </main>
  );
}
