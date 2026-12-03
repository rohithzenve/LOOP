import { CERTIFICATES, CERTIFICATE_MIN_AGE } from "../constants/certificates";

export const isAllowedForProfile = (item, profile) => {
  if (!profile) return false;
  if (profile.isKids) {
    return item.kids === true && item.certificate === CERTIFICATES.U;
  }
  const minAge = item.minAge ?? CERTIFICATE_MIN_AGE[item.certificate] ?? 18;
  return profile.age >= minAge;
};

export const filterForProfile = (items, profile) =>
  items.filter((item) => isAllowedForProfile(item, profile));
