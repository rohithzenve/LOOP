import { ASSET_BASE_URL } from "../api/config";

export const resolveAssetUrl = (path) => {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${ASSET_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};
