import client from "../client";
import { ENDPOINTS } from "../endpoints";
import { USE_MOCK } from "../config";
import { normalizeMovie } from "../mappers/movieMapper";
import { mockMovies } from "../../data/mockMovies";
import { mockExtraMovies } from "../../data/mockExtraMovies";

const MOCK_DELAY = 700;

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

function unwrapList(data) {
  if (Array.isArray(data)) {
    return data;
  }
  if (data && data.content) {
    return data.content;
  }
  return [];
}

export async function getMovies() {
  let rawList = [];

  if (USE_MOCK) {
    await wait(MOCK_DELAY);
    rawList = mockMovies.concat(mockExtraMovies);
  } 
  
else {
    const response = await client.get(ENDPOINTS.MOVIES.LIST);
    rawList = unwrapList(response.data);
  }

  const finalMovies = [];
  for (let i = 0; i < rawList.length; i++) {
    const cleanMovie = normalizeMovie(rawList[i]);
    finalMovies.push(cleanMovie);
  }

  return finalMovies;
}

export async function getMovieById(id) {
  if (USE_MOCK) {
    const allMockMovies = mockMovies.concat(mockExtraMovies);

    for (let i = 0; i < allMockMovies.length; i++) {
      const item = allMockMovies[i];
      if (String(item.id) === String(id)) {
        return normalizeMovie(item);
      }
    }

    return null;
  }

  const response = await client.get(ENDPOINTS.MOVIES.DETAIL(id));
  return normalizeMovie(response.data);
}
