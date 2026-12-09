import { resolveAssetUrl } from "./assetUrl";

export function isValidKind(kind) {
  return kind === "languages" || kind === "genres";
}

export function getKindTitle(kind) {
  if (kind === "languages") {
    return "Popular Languages";
  }
  return "Popular Genres";
}

export function categoryPath(kind, name) {
  if (!name) {
    return "/categories/" + kind;
  }
  return "/categories/" + kind + "/" + encodeURIComponent(name);
}

export function removeShows(movies) {
  const result = [];

  for (let i = 0; i < movies.length; i++) {
    if (movies[i].type !== "show") {
      result.push(movies[i]);
    }
  }

  return result;
}

function getNames(movie, kind) {
  if (kind === "languages") {
    return movie.languages;
  }
  return movie.genres;
}

export function filterByCategory(movies, kind, name) {
  const result = [];

  for (let i = 0; i < movies.length; i++) {
    const names = getNames(movies[i], kind);
    if (names.includes(name)) {
      result.push(movies[i]);
    }
  }

  return result;
}

export function buildCards(movies, kind) {
  const grouped = {};

  for (let i = 0; i < movies.length; i++) {
    const names = getNames(movies[i], kind);

    for (let j = 0; j < names.length; j++) {
      const name = names[j];
      if (!grouped[name]) {
        grouped[name] = [];
      }
      grouped[name].push(movies[i]);
    }
  }

  const cards = [];
  const keys = Object.keys(grouped);

  for (let i = 0; i < keys.length; i++) {
    const name = keys[i];
    const label = name;

    cards.push({
      name: name,
      label: label,
      kind: kind,
      image: resolveAssetUrl(grouped[name][0].banner),
      count: grouped[name].length,
    });
  }

  cards.sort(function (a, b) {
    return b.count - a.count;
  });

  return cards;
}