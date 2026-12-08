const TYPE_LABELS = {
  movie: "Movies",
  series: "Web Series",
  show: "TV Shows",
};

const SERIAL_GENRES = ["Drama", "Family", "Romance", "Serial"];

function byRating(a, b) {
  return b.rating - a.rating;
}

function byDate(a, b) {
  return new Date(b.addedAt) - new Date(a.addedAt);
}

export function getFeatured(movies, count = 5) {
  const trending = [];
  const others = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].trending) {
      trending.push(movies[i]);
    } else {
      others.push(movies[i]);
    }
  }

  trending.sort(byRating);
  others.sort(byRating);

  const combined = trending.concat(others);
  return combined.slice(0, count);
}

export function getTrending(movies) {
  const trending = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].trending) {
      trending.push(movies[i]);
    }
  }

  trending.sort(byRating);
  return trending.slice(0, 10);
}

export function getRecentlyAdded(movies) {
  const copy = movies.slice();
  copy.sort(byDate);
  return copy;
}

export function getTopRated(movies) {
  const copy = movies.slice();
  copy.sort(byRating);
  return copy;
}

export function getRecommended(movies) {
  return getTopRated(movies);
}

export function getTopTen(movies) {
  const topRated = getTopRated(movies);
  return topRated.slice(0, 10);
}

export function getSerials(shows) {
  const result = [];

  for (let i = 0; i < shows.length; i++) {
    const show = shows[i];
    let isSerial = false;

    for (let j = 0; j < show.genres.length; j++) {
      if (SERIAL_GENRES.includes(show.genres[j])) {
        isSerial = true;
        break;
      }
    }

    if (isSerial) {
      result.push(show);
    }
  }

  return result;
}

export function getChannels(shows) {
  const channels = {};

  for (let i = 0; i < shows.length; i++) {
    const show = shows[i];
    if (!show.channel) {
      continue;
    }

    if (!channels[show.channel]) {
      channels[show.channel] = {
        name: show.channel,
        logo: show.channelLogo,
        count: 0,
      };
    }

    channels[show.channel].count += 1;
  }

  const list = Object.values(channels);
  list.sort(function (a, b) {
    return b.count - a.count;
  });

  return list;
}

export function getGenreCollections(movies, max = 4, minCount = 2) {
  const grouped = {};

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    for (let j = 0; j < movie.genres.length; j++) {
      const genre = movie.genres[j];
      if (!grouped[genre]) {
        grouped[genre] = [];
      }
      grouped[genre].push(movie);
    }
  }

  const collections = [];
  const genreNames = Object.keys(grouped);

  for (let i = 0; i < genreNames.length; i++) {
    const genreName = genreNames[i];
    const list = grouped[genreName];

    if (list.length >= minCount) {
      list.sort(byRating);
      collections.push({ genre: genreName, movies: list });
    }
  }

  collections.sort(function (a, b) {
    return b.movies.length - a.movies.length;
  });

  return collections.slice(0, max);
}

export function getSimilarMovies(movie, movies, limit = 12) {
  const matches = [];

  for (let i = 0; i < movies.length; i++) {
    const item = movies[i];
    if (item.id === movie.id) {
      continue;
    }

    let sharedCount = 0;
    for (let j = 0; j < item.genres.length; j++) {
      if (movie.genres.includes(item.genres[j])) {
        sharedCount += 1;
      }
    }

    if (sharedCount > 0) {
      matches.push({ item: item, shared: sharedCount });
    }
  }

  matches.sort(function (a, b) {
    if (b.shared !== a.shared) {
      return b.shared - a.shared;
    }
    return b.item.rating - a.item.rating;
  });

  const similar = [];
  const maxItems = Math.min(limit, matches.length);
  for (let i = 0; i < maxItems; i++) {
    similar.push(matches[i].item);
  }

  return similar;
}

export function collectionPath(key, type) {
  let fullKey = key;
  if (type) {
    fullKey = type + ":" + key;
  }
  return "/browse/" + encodeURIComponent(fullKey);
}

function splitKey(key) {
  const index = key.indexOf(":");
  if (index === -1) {
    return { type: null, name: key };
  }
  return {
    type: key.slice(0, index),
    name: key.slice(index + 1),
  };
}

function withoutShows(movies) {
  const result = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].type !== "show") {
      result.push(movies[i]);
    }
  }

  return result;
}

export function getCollection(key, movies) {
  const parsed = splitKey(key);
  const type = parsed.type;
  const name = parsed.name;

  let pool = [];
  if (type) {
    for (let i = 0; i < movies.length; i++) {
      if (movies[i].type === type) {
        pool.push(movies[i]);
      }
    }
  } else {
    pool = movies;
  }

  let label = "Titles";
  if (type && TYPE_LABELS[type]) {
    label = TYPE_LABELS[type];
  }

  if (name === "trending") {
    let title = "Trending Now";
    if (type) {
      title = "Trending " + label;
    }
    return { title: title, movies: getTrending(pool) };
  }

  if (name === "recently-added") {
    let title = "Recently Added";
    if (type) {
      title = "New " + label;
    }
    return { title: title, movies: getRecentlyAdded(pool) };
  }

  if (name === "recommended") {
    return { title: "Recommended For You", movies: getRecommended(pool) };
  }

  if (name === "top-rated") {
    return { title: "Top Rated " + label, movies: getTopRated(pool) };
  }

  if (name === "top-ten") {
    return { title: "Top 10 " + label, movies: getTopTen(pool) };
  }

  if (name === "serials") {
    return { title: "Popular Serials", movies: getSerials(pool) };
  }

  if (name === "languages") {
    return {
      title: "Popular Languages",
      movies: getTopRated(withoutShows(pool)),
    };
  }

  if (name === "genres") {
    return {
      title: "Popular Genres",
      movies: getTopRated(withoutShows(pool)),
    };
  }

  if (name.startsWith("channel-")) {
    const channel = name.slice(8);
    const channelMovies = [];

    for (let i = 0; i < pool.length; i++) {
      if (pool[i].channel === channel) {
        channelMovies.push(pool[i]);
      }
    }

    channelMovies.sort(byRating);
    return { title: channel, movies: channelMovies };
  }

  if (name.startsWith("genre-")) {
    const genre = name.slice(6);
    const genreMovies = [];

    for (let i = 0; i < pool.length; i++) {
      if (pool[i].genres.includes(genre)) {
        genreMovies.push(pool[i]);
      }
    }

    genreMovies.sort(byRating);

    let title = "Best of " + genre;
    if (type) {
      title = genre + " " + label;
    }

    return { title: title, movies: genreMovies };
  }

  return { title: "Collection", movies: [] };
}