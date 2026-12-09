import MovieCard from "./MovieCard";

export default function MovieGrid({
  movies,
  preview = true,
  columns = "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6",
}) {
  return (
    <div className={`grid gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 ${columns}`}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} fluid preview={preview} />
      ))}
    </div>
  );
}
