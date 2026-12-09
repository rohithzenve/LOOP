import client from "../client";
import { ENDPOINTS } from "../endpoints";
import { USE_MOCK } from "../config";
import { normalizeMovie } from "../mappers/movieMapper";
import { mockMovies } from "../../data/mockMovies";
import { mockExtraMovies } from "../../data/mockExtraMovies";

const MOCK_DELAY = 400;
const CATEGORY_NAMES = ["action", "comedy", "horror", "kids", "romance"];
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function unwrapList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return unwrapList(data.data);
  if (Array.isArray(data?.movies)) return data.movies;
  if (Array.isArray(data?.results)) return data.results;
  return [];
}

function mapMovies(data) {
  return unwrapList(data).map(normalizeMovie);
}

async function getMockMovies() {
  await wait(MOCK_DELAY);

  return mockMovies.concat(mockExtraMovies).map(normalizeMovie);
}

function filterMockCategory(movies, category) {
  return movies.filter((movie) => {
    if (category === "kids") {
      return (
        movie.kids === true ||
        movie.genres.some((genre) =>
          ["kids", "children", "cartoon", "animation"].includes(
            genre.toLowerCase(),
          ),
        )
      );
    }

    return movie.genres.some(
      (genre) => genre.toLowerCase() === category.toLowerCase(),
    );
  });
}
export async function getBannerMovies() {
  if (USE_MOCK) {
    const movies = await getMockMovies();
    return movies.filter((movie) => movie.type === "movie").slice(0, 5);
  }
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.HOME);
  return mapMovies(data);
}

export async function getHomeMovies() {
  if (USE_MOCK) {
    const movies = await getMockMovies();
    return movies.filter((movie) => movie.type === "movie").slice(0, 20);
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.HOME);
  return mapMovies(data);
}

export async function getMovies(params = {}) {
  if (USE_MOCK) {
    return getMockMovies();
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.VIEW_MORE, { params });
  return mapMovies(data);
}

export async function getMoviesByCategory(category) {
  const normalizedCategory = String(category).toLowerCase();
  if (!CATEGORY_NAMES.includes(normalizedCategory)) {
    throw new Error(`Unsupported movie category: ${category}`);
  }
  if (USE_MOCK) {
    const movies = await getMockMovies();
    return filterMockCategory(movies, normalizedCategory);
  }
  const { data } = await client.get(
    ENDPOINTS.MOVIES.CATEGORY(normalizedCategory),
  );
  return mapMovies(data);
}

export async function getMovieById(id) {
  if (USE_MOCK) {
    const movies = await getMockMovies();
    return movies.find((movie) => String(movie.id) === String(id)) || null;
  }
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.DETAIL(id));
  return normalizeMovie(data);
}

export async function getMoviePreview(id) {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.PREVIEW(id));
  return data;
}

export async function getMoviesByGenre(genre) {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.GENRE(genre));
  return mapMovies(data);
}

export async function getMoviesByLanguage(language) {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.LIST, {
    params: { language },
  });
  return mapMovies(data);
}

export async function getFilteredMovies(params = {}) {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.LIST, { params });
  return mapMovies(data);
}

export async function getLanguages() {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.LANGUAGES);
  return data;
}

export async function getGenres() {
  const { data } = await client.get(ENDPOINTS.BANNER_MOVIES.GENRES);
  return data;
}
