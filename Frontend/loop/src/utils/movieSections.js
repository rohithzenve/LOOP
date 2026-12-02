const byRating = (a, b) => b.rating - a.rating;
const byDate = (a, b) => new Date(b.addedAt) - new Date(a.addedAt);

export const getFeatured = (movies, count = 5) => {
  const trending = movies.filter((movie) => movie.trending).sort(byRating);
  const others = movies.filter((movie) => !movie.trending).sort(byRating);
  return [...trending, ...others].slice(0, count);
};

export const getTrending = (movies) =>
  movies
    .filter((movie) => movie.trending)
    .sort(byRating)
    .slice(0, 10);

export const getRecentlyAdded = (movies) => [...movies].sort(byDate);

export const getRecommended = (movies) => [...movies].sort(byRating);

export const getGenreCollections = (movies, max = 4) => {
  const map = new Map();

  movies.forEach((movie) => {
    movie.genres.forEach((genre) => {
      if (!map.has(genre)) map.set(genre, []);
      map.get(genre).push(movie);
    });
  });

  return [...map.entries()]
    .filter(([, list]) => list.length >= 2)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, max)
    .map(([genre, list]) => ({ genre, movies: list.sort(byRating) }));
};

export const getSimilarMovies = (movie, movies, limit = 12) =>
  movies
    .filter((item) => item.id !== movie.id)
    .map((item) => ({
      item,
      shared: item.genres.filter((genre) => movie.genres.includes(genre))
        .length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.item.rating - a.item.rating)
    .slice(0, limit)
    .map(({ item }) => item);

export const collectionPath = (key) => `/browse/${encodeURIComponent(key)}`;

export const getCollection = (key, movies) => {
  if (key === "trending")
    return { title: "Trending Now", movies: getTrending(movies) };
  if (key === "recently-added")
    return { title: "Recently Added", movies: getRecentlyAdded(movies) };
  if (key === "recommended")
    return { title: "Recommended For You", movies: getRecommended(movies) };

  if (key.startsWith("genre-")) {
    const genre = key.slice(6);
    return {
      title: `Best of ${genre}`,
      movies: movies
        .filter((movie) => movie.genres.includes(genre))
        .sort(byRating),
    };
  }

  return { title: "Collection", movies: [] };
};
