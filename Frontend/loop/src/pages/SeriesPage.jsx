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

export default function SeriesPage() {
  const { movies, loading } = useMovies();

  if (loading) {
    return <PageSkeleton />;
  }

  const series = [];
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].type === "series") {
      series.push(movies[i]);
    }
  }

  if (series.length === 0) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">
        No web series available yet.
      </p>
    );
  }

  const featuredSeries = getFeatured(series);
  const trendingSeries = getTrending(series);
  const newSeries = getRecentlyAdded(series);
  const topRatedSeries = getTopRated(series);

  return (
    <main>
      <HeroBanner movies={featuredSeries} />

      <div className="relative z-10 -mt-12 space-y-2">
        <MovieCarousel
          title="Trending Web Series"
          movies={trendingSeries}
          topTen
          viewAllTo={collectionPath("trending", "series")}
        />

        <MovieCarousel
          title="New Web Series"
          movies={newSeries}
          viewAllTo={collectionPath("recently-added", "series")}
        />

        <MovieCarousel
          title="Top Rated Web Series"
          movies={topRatedSeries}
          viewAllTo={collectionPath("top-rated", "series")}
        />

        <GenreRows movies={series} type="series" label="Web Series" />
      </div>
    </main>
  );
}
