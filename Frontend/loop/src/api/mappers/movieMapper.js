import { resolveAssetUrl } from "../../utils/assetUrl";

const KIDS_GENRES = ["kids", "cartoon", "animation", "children"];

const toList = (value) => {
  if (Array.isArray(value)) return value.flatMap(toList);
  if (!value) return [];
  return String(value)
    .split(/[,/|]/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const parseDuration = (value) => {
  if (!value) return "";
  const iso = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?$/i.exec(value);
  if (!iso) return value;
  const hours = Number(iso[1] || 0);
  const minutes = Number(iso[2] || 0);
  if (!hours && !minutes) return "";
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
};

const parseCertificate = (value) => {
  const text = String(value || "")
    .toUpperCase()
    .trim();
  if (text.startsWith("U/A") || text.startsWith("UA")) return "U/A";
  if (text.startsWith("U")) return "U";
  if (text.startsWith("R")) return "R";
  return "A";
};

const parseMinAge = (value) => {
  const match = /(\d+)/.exec(String(value || ""));
  return match ? Number(match[1]) : null;
};

const parseType = (value) => {
  const text = String(value || "movie").toLowerCase();
  if (text.includes("series")) return "series";
  if (text.includes("show") || text.includes("tv")) return "show";
  return "movie";
};

const getId = (raw) => {
  if (raw.id) return String(raw.id);
  const parts = String(raw.url || "")
    .split("/")
    .filter(Boolean);
  const last =
    parts[parts.length - 1] === "watch"
      ? parts[parts.length - 2]
      : parts[parts.length - 1];
  return last || String(raw.title);
};

const getAddedDate = (raw) => {
  const date =
    raw.addedAt ??
    raw.added_at ??
    raw.raw_ld_json?.uploadDate ??
    raw.crawled_at ??
    "";
  return String(date).slice(0, 10) || "2000-01-01";
};

export const normalizeMovie = (raw) => {
  const genres = toList(raw.genres ?? raw.genre);
  const languages = toList(raw.languages ?? raw.language);
  const certificate = parseCertificate(raw.certificate ?? raw.age_rating);
  const poster = raw.poster ?? raw.thumbnail_url ?? "";
  const banner = raw.banner ?? raw.banner_url ?? poster;
  const kids =
    raw.kids ??
    (certificate === "U" &&
      genres.some((genre) => KIDS_GENRES.includes(genre.toLowerCase())));

  return {
    id: getId(raw),
    title: raw.title,
    type: parseType(raw.type ?? raw.content_type),
    certificate,
    minAge: raw.minAge ?? parseMinAge(raw.age_rating),
    kids,
    year: Number(raw.year) || null,
    duration: parseDuration(raw.duration),
    genres,
    languages,
    rating: Number(raw.rating) || 0,
    director: raw.director || "",
    cast: toList(raw.cast),
    description: raw.description || "",
    poster: resolveAssetUrl(poster),
    banner: resolveAssetUrl(banner),
    trending: Boolean(raw.trending),
    addedAt: getAddedDate(raw),
  };
};
