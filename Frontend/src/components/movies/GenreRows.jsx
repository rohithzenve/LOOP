import MovieCarousel from "./MovieCarousel";
import { collectionPath, getGenreCollections } from "../../utils/movieSections";

export default function GenreRows({
  movies,
  type,
  label,
  max = 6,
  minCount = 2,
}) {
  const collections = getGenreCollections(movies, max, minCount);

  function renderGenreRow(item) {
    let rowTitle = item.genre;
    if (label) {
      rowTitle = item.genre + " " + label;
    }

    const viewAllLink = collectionPath("genre-" + item.genre, type);

    return (
      <MovieCarousel
        key={item.genre}
        title={rowTitle}
        movies={item.movies}
        viewAllTo={viewAllLink}
      />
    );
  }

  return <>{collections.map(renderGenreRow)}</>;
}
