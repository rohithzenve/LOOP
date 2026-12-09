import client from "../client";
import { ENDPOINTS } from "../endpoints";

// Read endpoint documented. No write endpoint was supplied.
export async function getRecentlyViewed(userId) {
  const { data } = await client.get(ENDPOINTS.RECENTLY_VIEWED.LIST(userId));
  return data;
}
