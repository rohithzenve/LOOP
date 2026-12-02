import client from "../client";
import { ENDPOINTS } from "../endpoints";
import { USE_MOCK } from "../config";
import { mockMovies } from "../../data/mockMovies";
import { mockExtraMovies } from "../../data/mockExtraMovies";
import { resolveAssetUrl } from "../../utils/assetUrl";

const MOCK_DELAY = 700;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withAssetUrls = (movie) => ({
  ...movie,
  poster: resolveAssetUrl(movie.poster),
  banner: resolveAssetUrl(movie.banner),
  previewUrl: resolveAssetUrl(movie.previewUrl),
});

export const getMovies = async () => {
  if (USE_MOCK) {
    await wait(MOCK_DELAY);
    return [...mockMovies, ...mockExtraMovies].map(withAssetUrls);
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.LIST);
  return data.map(withAssetUrls);
};

export const getMovieById = async (id) => {
  if (USE_MOCK) {
    const movie = [...mockMovies, ...mockExtraMovies].find(
      (item) => item.id === id,
    );
    return movie ? withAssetUrls(movie) : null;
  }
  const { data } = await client.get(ENDPOINTS.MOVIES.DETAIL(id));
  return withAssetUrls(data);
};
