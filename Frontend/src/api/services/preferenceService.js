import client from "../client";
import { ENDPOINTS } from "../endpoints";

export async function getPreferences(userId) {
  const { data } = await client.get(ENDPOINTS.PREFERENCES.GET(userId));
  return data;
}
