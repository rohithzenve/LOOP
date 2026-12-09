import { CERTIFICATES, CERTIFICATE_MIN_AGE } from "../constants/certificates";

export function isAllowedForProfile(item, profile) {
  if (!profile) {
    return false;
  }

  if (profile.isKids) {
    return item.kids === true && item.certificate === CERTIFICATES.U;
  }

  let minAge = 18;

  if (item.minAge !== undefined && item.minAge !== null) {
    minAge = item.minAge;
  } else if (
    CERTIFICATE_MIN_AGE[item.certificate] !== undefined &&
    CERTIFICATE_MIN_AGE[item.certificate] !== null
  ) {
    minAge = CERTIFICATE_MIN_AGE[item.certificate];
  }

  return profile.age >= minAge;
}

export function filterForProfile(items, profile) {
  const allowedItems = [];

  for (let i = 0; i < items.length; i++) {
    if (isAllowedForProfile(items[i], profile)) {
      allowedItems.push(items[i]);
    }
  }

  return allowedItems;
}
