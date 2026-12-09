import client from "../client";
import { ENDPOINTS } from "../endpoints";

export async function getProfiles() {
  const { data } = await client.get(ENDPOINTS.PROFILES.LIST);
  return data;
}

export async function createProfile(profile) {
  const { data } = await client.post(ENDPOINTS.PROFILES.CREATE, {
    name: profile.name,
    age: profile.age,
    isKids: profile.isKids,
  });
  return data;
}

export async function deleteProfile(profileId) {
  const { data } = await client.delete(ENDPOINTS.PROFILES.DELETE(profileId));
  return data;
}
