import client from "../client";
import { ENDPOINTS } from "../endpoints";

// The supplied backend document confirms this GET route only.
// Add/remove mutations are intentionally not invented here.
export async function getWatchlist(userId) {
  const { data } = await client.get(ENDPOINTS.WATCHLIST.LIST(userId));
  return data;
}
