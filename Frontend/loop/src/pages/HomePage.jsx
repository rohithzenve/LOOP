import { useMemo } from "react";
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

  const sections = useMemo(
    () => ({
      featured: getFeatured(movies),
      trending: getTrending(movies),
      recent: getRecentlyAdded(movies),
      recommended: getRecommended(movies),
      genres: getGenreCollections(movies),
    }),
    [movies],
  );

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

  return (
    <main>
      <HeroBanner movies={sections.featured} />
      <div className="relative z-10 -mt-12 space-y-2">
        <MovieCarousel
          title="Trending Now"
          movies={sections.trending}
          topTen
          viewAllTo={collectionPath("trending")}
        />
        <MovieCarousel
          title="Recently Added"
          movies={sections.recent}
          viewAllTo={collectionPath("recently-added")}
        />
        <MovieCarousel
          title="Recommended For You"
          movies={sections.recommended}
          viewAllTo={collectionPath("recommended")}
        />
        {sections.genres.map((collection) => (
          <MovieCarousel
            key={collection.genre}
            title={`Best of ${collection.genre}`}
            movies={collection.movies}
            viewAllTo={collectionPath(`genre-${collection.genre}`)}
          />
        ))}
      </div>
    </main>
  );
}
