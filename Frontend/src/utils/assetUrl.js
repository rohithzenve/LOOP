import { ASSET_BASE_URL } from "../api/config";

export function resolveAssetUrl(path) {
  if (!path) {
    return "";
  }

  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("//") ||
    path.startsWith("data:")
  ) {
    return path;
  }

  if (path.startsWith("/")) {
    return ASSET_BASE_URL + path;
  }

  return ASSET_BASE_URL + "/" + path;
}
