import useMovies from "../hooks/useMovies";
import HeroBanner from "../components/movies/HeroBanner";
import MovieCarousel from "../components/movies/MovieCarousel";
import GenreRows from "../components/movies/GenreRows";
import PageSkeleton from "../components/movies/PageSkeleton";
import {
  collectionPath,
  getFeatured,
  getRecentlyAdded,
  getTopRated,
  getTrending,
} from "../utils/movieSections";

export default function MoviesPage() {
  const { movies, loading } = useMovies();

  if (loading) {
    return <PageSkeleton />;
  }

  const films = [];
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].type === "movie") {
      films.push(movies[i]);
    }
  }

  if (films.length === 0) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">No movies available yet.</p>
    );
  }

  const featuredFilms = getFeatured(films);
  const trendingFilms = getTrending(films);
  const newFilms = getRecentlyAdded(films);
  const topRatedFilms = getTopRated(films);

  return (
    <main>
      <HeroBanner movies={featuredFilms} />

      <div className="relative z-10 -mt-12 space-y-2">
        <MovieCarousel
          title="Trending Movies"
          movies={trendingFilms}
          topTen
          viewAllTo={collectionPath("trending", "movie")}
        />

        <MovieCarousel
          title="New Movies"
          movies={newFilms}
          viewAllTo={collectionPath("recently-added", "movie")}
        />

        <MovieCarousel
          title="Top Rated Movies"
          movies={topRatedFilms}
          viewAllTo={collectionPath("top-rated", "movie")}
        />

        <GenreRows movies={films} type="movie" label="Movies" />
      </div>
    </main>
  );
}
