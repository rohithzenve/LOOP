import useMovies from "../hooks/useMovies";
import HeroBanner from "../components/movies/HeroBanner";
import MovieCarousel from "../components/movies/MovieCarousel";
import ChannelRow from "../components/movies/ChannelRow";
import GenreRows from "../components/movies/GenreRows";
import PageSkeleton from "../components/movies/PageSkeleton";
import {
  collectionPath,
  getFeatured,
  getRecentlyAdded,
  getSerials,
  getTopTen,
} from "../utils/movieSections";

export default function ShowsPage() {
  const { movies, loading } = useMovies();

  if (loading) {
    return <PageSkeleton />;
  }

  const shows = [];
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].type === "show") {
      shows.push(movies[i]);
    }
  }

  if (shows.length === 0) {
    return (
      <p className="px-6 pt-32 text-muted md:px-14">
        No TV shows available yet.
      </p>
    );
  }

  const featuredShows = getFeatured(shows);
  const topTenShows = getTopTen(shows);
  const popularSerials = getSerials(shows);
  const recentShows = getRecentlyAdded(shows);

  return (
    <main>
      <HeroBanner movies={featuredShows} />

      <div className="relative z-10 -mt-12 space-y-2">
        <ChannelRow shows={shows} />

        <MovieCarousel
          title="Top 10 TV Shows"
          movies={topTenShows}
          topTen
          viewAllTo={collectionPath("top-ten", "show")}
        />

        <MovieCarousel
          title="Popular Serials"
          movies={popularSerials}
          viewAllTo={collectionPath("serials", "show")}
        />

        <MovieCarousel
          title="Recently Added"
          movies={recentShows}
          viewAllTo={collectionPath("recently-added", "show")}
        />

        <GenreRows movies={shows} type="show" label="TV Shows" max={4} />
      </div>
    </main>
  );
}
