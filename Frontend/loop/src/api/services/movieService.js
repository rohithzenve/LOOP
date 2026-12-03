import client from "../client";
import { ENDPOINTS } from "../endpoints";
import { USE_MOCK } from "../config";
import { normalizeMovie } from "../mappers/movieMapper";
import { mockMovies } from "../../data/mockMovies";
import { mockExtraMovies } from "../../data/mockExtraMovies";

const MOCK_DELAY = 700;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const unwrapList = (data) =>
  Array.isArray(data) ? data : (data?.content ?? []);

export const getMovies = async () => {
  if (USE_MOCK) {
    await wait(MOCK_DELAY);
    return [...mockMovies, ...mockExtraMovies].map(normalizeMovie);
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.LIST);
  return unwrapList(data).map(normalizeMovie);
};

export const getMovieById = async (id) => {
  if (USE_MOCK) {
    const movie = [...mockMovies, ...mockExtraMovies].find(
      (item) => String(item.id) === String(id),
    );
    return movie ? normalizeMovie(movie) : null;
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.DETAIL(id));
  return normalizeMovie(data);
};
