export function getHeroMeta(movie) {
  const parts = [
    movie.year,
    movie.certificate,
    movie.duration,
    movie.languages.join(", "),
  ];
  return parts.join(" • ");
}

export function getCardMeta(movie) {
  const parts = [
    movie.year,
    movie.certificate,
    movie.duration,
    movie.languages[0],
    movie.genres[0],
  ];
  return parts.join(" • ");
}

export function getLanguageLabel(movie) {
  if (movie.languages.length > 1) {
    return "Multi Language";
  }
  return movie.languages[0];
}

function parseMinutes(duration) {
  if (!duration) {
    return null;
  }

  const text = String(duration).toLowerCase();
  let total = 0;
  let found = false;
  let currentDigits = "";

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (ch >= "0" && ch <= "9") {
      currentDigits += ch;
    } else if (ch === "h" && currentDigits !== "") {
      total += Number(currentDigits) * 60;
      found = true;
      currentDigits = "";
    } else if (ch === "m" && currentDigits !== "") {
      total += Number(currentDigits);
      found = true;
      currentDigits = "";
    } else if (ch !== " ") {
      currentDigits = "";
    }
  }

  if (!found) {
    return null;
  }
  return total;
}

export function formatTimeLeft(movie, progress) {
  const total = parseMinutes(movie.duration);
  if (!total) {
    return "";
  }

  let left = Math.round(total * (1 - progress));
  if (left < 1) {
    left = 1;
  }

  const hours = Math.floor(left / 60);
  const minutes = left % 60;

  if (hours === 0) {
    return minutes + "m left";
  }
  if (minutes === 0) {
    return hours + "h left";
  }
  return hours + "h " + minutes + "m left";
}
