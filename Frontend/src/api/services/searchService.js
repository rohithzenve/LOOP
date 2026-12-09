import client from "../client";
import { ENDPOINTS } from "../endpoints";
import { normalizeMovie } from "../mappers/movieMapper";

function unwrapList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
}

function mapResults(data) {
  return unwrapList(data).map(normalizeMovie);
}

export async function searchMovies(query) {
  const { data } = await client.get(ENDPOINTS.SEARCH.LIST, {
    params: { q: query },
  });
  return mapResults(data);
}

export async function fuzzySearchMovies(query) {
  const { data } = await client.get(ENDPOINTS.SEARCH.FUZZY, {
    params: { q: query },
  });
  return mapResults(data);
}

export async function getSearchMovieById(id) {
  const { data } = await client.get(ENDPOINTS.SEARCH.BY_ID(id));
  return normalizeMovie(data);
}

export async function filterSearchMovies(params = {}) {
  const { data } = await client.get(ENDPOINTS.SEARCH.LIST, { params });
  return mapResults(data);
}

export async function getMoviesStartingWith(letter) {
  const { data } = await client.get(ENDPOINTS.SEARCH.STARTS_WITH(letter));
  return mapResults(data);
}

export async function getTrendingMovies() {
  const { data } = await client.get(ENDPOINTS.SEARCH.TRENDING);
  return mapResults(data);
}

export async function getLatestMovies(params = {}) {
  const { data } = await client.get(ENDPOINTS.SEARCH.LATEST, { params });
  return mapResults(data);
}

export async function getSearchHistory(userId) {
  const { data } = await client.get(ENDPOINTS.SEARCH.HISTORY(userId));
  return data;
}
