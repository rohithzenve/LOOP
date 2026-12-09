import { resolveAssetUrl } from "../../utils/assetUrl";

const KIDS_GENRES = ["kids", "cartoon", "animation", "children"];

function toList(value) {
  if (!value) {
    return [];
  }

  const result = [];

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const items = toList(value[i]);
      for (let j = 0; j < items.length; j++) {
        result.push(items[j]);
      }
    }
    return result;
  }

  const text = String(value).replaceAll("/", ",").replaceAll("|", ",");
  const parts = text.split(",");

  for (let i = 0; i < parts.length; i++) {
    const cleanItem = parts[i].trim();
    if (cleanItem !== "") {
      result.push(cleanItem);
    }
  }

  return result;
}

function parseDuration(value) {
  if (!value) {
    return "";
  }

  const text = String(value).toUpperCase().trim();
  if (!text.startsWith("PT")) {
    return value;
  }

  let remaining = text.slice(2);
  let hours = 0;
  let minutes = 0;

  if (remaining.includes("H")) {
    const hourParts = remaining.split("H");
    hours = Number(hourParts[0]) || 0;
    remaining = hourParts[1];
  }
  if (remaining.includes("M")) {
    const minParts = remaining.split("M");
    minutes = Number(minParts[0]) || 0;
  }

  if (hours === 0 && minutes === 0) {
    return "";
  }

  if (hours > 0) {
    return hours + "h " + minutes + "m";
  }

  return minutes + "m";
}

function parseCertificate(value) {
  let text = "";
  if (value) {
    text = String(value).toUpperCase().trim();
  }

  if (text.startsWith("U/A") || text.startsWith("UA")) {
    return "U/A";
  }
  if (text.startsWith("U")) {
    return "U";
  }
  if (text.startsWith("R")) {
    return "R";
  }
  return "A";
}

function parseMinAge(value) {
  if (!value) {
    return null;
  }

  const text = String(value);
  let digits = "";

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch >= "0" && ch <= "9") {
      digits += ch;
    } else if (digits.length > 0) {
      break;
    }
  }

  if (digits.length > 0) {
    return Number(digits);
  }
  return null;
}

function parseType(value) {
  let text = "movie";
  if (value) {
    text = String(value).toLowerCase();
  }

  if (text.includes("series")) {
    return "series";
  }
  if (text.includes("show") || text.includes("tv")) {
    return "show";
  }
  return "movie";
}

function getId(raw) {
  if (raw.id) {
    return String(raw.id);
  }

  if (raw.url) {
    const rawParts = String(raw.url).split("/");
    const parts = [];

    for (let i = 0; i < rawParts.length; i++) {
      if (rawParts[i] !== "") {
        parts.push(rawParts[i]);
      }
    }

    if (parts.length > 0) {
      const last = parts[parts.length - 1];
      if (last === "watch" && parts.length >= 2) {
        return parts[parts.length - 2];
      }
      if (last !== "watch") {
        return last;
      }
    }
  }

  return String(raw.title);
}

function getAddedDate(raw) {
  let date = "";

  if (raw.addedAt) {
    date = raw.addedAt;
  } else if (raw.added_at) {
    date = raw.added_at;
  } else if (raw.raw_ld_json && raw.raw_ld_json.uploadDate) {
    date = raw.raw_ld_json.uploadDate;
  } else if (raw.crawled_at) {
    date = raw.crawled_at;
  }

  const shortDate = String(date).slice(0, 10);
  if (shortDate) {
    return shortDate;
  }
  return "2000-01-01";
}

export function normalizeMovie(raw) {
  let rawGenres = raw.genre;
  if (raw.genres !== undefined && raw.genres !== null) {
    rawGenres = raw.genres;
  }
  const genres = toList(rawGenres);

  let rawLanguages = raw.language;
  if (raw.languages !== undefined && raw.languages !== null) {
    rawLanguages = raw.languages;
  }
  const languages = toList(rawLanguages);

  let rawCert = raw.age_rating;
  if (raw.certificate !== undefined && raw.certificate !== null) {
    rawCert = raw.certificate;
  }
  const certificate = parseCertificate(rawCert);

  let poster = "";
  if (raw.poster) {
    poster = raw.poster;
  } else if (raw.thumbnail_url) {
    poster = raw.thumbnail_url;
  }

  let banner = poster;
  if (raw.banner) {
    banner = raw.banner;
  } else if (raw.banner_url) {
    banner = raw.banner_url;
  }

  let kids = false;
  if (raw.kids !== undefined && raw.kids !== null) {
    kids = raw.kids;
  } else if (certificate === "U") {
    for (let i = 0; i < genres.length; i++) {
      const genreName = genres[i].toLowerCase();
      if (KIDS_GENRES.includes(genreName)) {
        kids = true;
        break;
      }
    }
  }

  let minAge = parseMinAge(raw.age_rating);
  if (raw.minAge !== undefined && raw.minAge !== null) {
    minAge = raw.minAge;
  }

  let rawType = raw.content_type;
  if (raw.type !== undefined && raw.type !== null) {
    rawType = raw.type;
  }

  let channel = "";
  if (raw.channel) {
    channel = raw.channel;
  } else if (raw.network) {
    channel = raw.network;
  }

  let channelLogo = "";
  if (raw.channelLogo) {
    channelLogo = raw.channelLogo;
  } else if (raw.channel_logo) {
    channelLogo = raw.channel_logo;
  }

  return {
    id: getId(raw),
    title: raw.title,
    type: parseType(rawType),
    certificate: certificate,
    minAge: minAge,
    kids: kids,
    year: Number(raw.year) || null,
    duration: parseDuration(raw.duration),
    genres: genres,
    languages: languages,
    rating: Number(raw.rating) || 0,
    director: raw.director || "",
    cast: toList(raw.cast),
    description: raw.description || "",
    poster: resolveAssetUrl(poster),
    banner: resolveAssetUrl(banner),
    channel: channel,
    channelLogo: resolveAssetUrl(channelLogo),
    trending: Boolean(raw.trending),
    addedAt: getAddedDate(raw),
  };
}
