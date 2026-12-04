import useMovies from "../hooks/useMovies";
import HeroBanner from "../components/movies/HeroBanner";
import HeroSkeleton from "../components/movies/HeroSkeleton";
import CarouselSkeleton from "../components/movies/CarouselSkeleton";
import MovieCarousel from "../components/movies/MovieCarousel";
import {
  collectionPath,
  getFeatured,
  getGenreCollections,
  getRecentlyAdded,
  getRecommended,
  getTrending,
} from "../utils/movieSections";

export default function HomePage() {
  const { movies, loading, error } = useMovies();

  if (loading) {
    return (
      <main>
        <HeroSkeleton />
        <div className="relative z-10 -mt-12 space-y-2">
          <CarouselSkeleton />
          <CarouselSkeleton />
          <CarouselSkeleton />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <div className="grid h-screen place-items-center text-muted">
        Could not load movies. Please try again.
      </div>
    );
  }

  const featuredMovies = getFeatured(movies);
  const trendingMovies = getTrending(movies);
  const recentMovies = getRecentlyAdded(movies);
  const recommendedMovies = getRecommended(movies);
  const genreCollections = getGenreCollections(movies);

  function renderGenreCarousel(collection) {
    const rowTitle = "Best of " + collection.genre;
    const viewAllLink = collectionPath("genre-" + collection.genre);

    return (
      <MovieCarousel
        key={collection.genre}
        title={rowTitle}
        movies={collection.movies}
        viewAllTo={viewAllLink}
      />
    );
  }

  return (
    <main>
      <HeroBanner movies={featuredMovies} />

      <div className="relative z-10 -mt-12 space-y-2">
        <MovieCarousel
          title="Trending Now"
          movies={trendingMovies}
          topTen
          viewAllTo={collectionPath("trending")}
        />

        <MovieCarousel
          title="Recently Added"
          movies={recentMovies}
          viewAllTo={collectionPath("recently-added")}
        />

        <MovieCarousel
          title="Recommended For You"
          movies={recommendedMovies}
          viewAllTo={collectionPath("recommended")}
        />

        {genreCollections.map(renderGenreCarousel)}
      </div>
    </main>
  );
}
