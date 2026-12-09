import client from "../client";
import { ENDPOINTS } from "../endpoints";

export async function getRecommendations(userId) {
  const { data } = await client.get(ENDPOINTS.RECOMMENDATIONS.LIST(userId));
  return data;
}
