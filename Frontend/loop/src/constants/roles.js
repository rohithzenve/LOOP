export const ROLES = {
  ADULT: "ADULT",
  TEEN: "TEEN",
  KIDS: "KIDS",
};

export const getRoleForProfile = (profile) => {
  if (profile.isKids) return ROLES.KIDS;
  if (profile.age >= 18) return ROLES.ADULT;
  return ROLES.TEEN;
};
