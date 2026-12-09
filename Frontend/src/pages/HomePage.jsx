import useMovies from "../hooks/useMovies";
import HeroBanner from "../components/movies/HeroBanner";
import HeroSkeleton from "../components/movies/HeroSkeleton";
import CarouselSkeleton from "../components/movies/CarouselSkeleton";
import MovieCarousel from "../components/movies/MovieCarousel";
import { collectionPath } from "../utils/movieSections";

const CATEGORY_SECTIONS = [
  { key: "action", title: "Action Movies" },
  { key: "comedy", title: "Comedy Movies" },
  { key: "horror", title: "Horror Movies" },
  { key: "kids", title: "Kids Movies" },
  { key: "romance", title: "Romance Movies" },
];

export default function HomePage() {
  const {
    bannerMovies = [],
    movies = [],
    categories = {},
    categoryErrors = {},
    loading,
    error,
  } = useMovies();

  if (loading) {
    return (
      <main>
        <HeroSkeleton />

        <div className="relative z-10 -mt-12 space-y-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <CarouselSkeleton key={index} />
          ))}
        </div>
      </main>
    );
  }

  const hasMovies = movies.length > 0;
  const hasBanner = bannerMovies.length > 0;

  const hasCategoryMovies = CATEGORY_SECTIONS.some(
    (section) => (categories[section.key] || []).length > 0,
  );

  if (!hasBanner && !hasMovies && !hasCategoryMovies) {
    return (
      <main className="grid min-h-[60vh] place-items-center px-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">
            Unable to load movies
          </h2>

          <p className="mt-2 text-sm text-muted">
            Please check your connection and try again.
          </p>

          {error && (
            <p className="mt-2 text-xs text-red-400">
              {error.userMessage || error.message}
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main>
      {hasBanner && <HeroBanner movies={bannerMovies} />}

      <div className="relative z-10 -mt-12 space-y-2 pb-12">
        {hasMovies && (
          <MovieCarousel
            title="Popular Movies"
            movies={movies}
            viewAllTo={collectionPath("popular")}
          />
        )}

        {CATEGORY_SECTIONS.map((section) => {
          const categoryMovies = categories[section.key] || [];

          if (categoryMovies.length === 0) {
            return null;
          }

          return (
            <MovieCarousel
              key={section.key}
              title={section.title}
              movies={categoryMovies}
              viewAllTo={collectionPath(`genre-${section.key}`)}
            />
          );
        })}
      </div>
    </main>
  );
}
