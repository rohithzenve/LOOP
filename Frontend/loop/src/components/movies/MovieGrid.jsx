import MovieCard from "./MovieCard";

export default function MovieGrid({
  movies,
  preview = true,
  columns = "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7",
}) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} fluid preview={preview} />
      ))}
    </div>
  );
}
