export const getHeroMeta = (movie) =>
  [
    movie.year,
    movie.certificate,
    movie.duration,
    movie.languages.join(", "),
  ].join(" • ");

export const getCardMeta = (movie) =>
  [
    movie.year,
    movie.certificate,
    movie.duration,
    movie.languages[0],
    movie.genres[0],
  ].join(" • ");

export const getLanguageLabel = (movie) =>
  movie.languages.length > 1 ? "Multi Language" : movie.languages[0];

const parseMinutes = (duration) => {
  const hours = /(\d+)\s*h/.exec(duration);
  const minutes = /(\d+)\s*m/.exec(duration);
  if (!hours && !minutes) return null;
  return (
    (hours ? Number(hours[1]) * 60 : 0) + (minutes ? Number(minutes[1]) : 0)
  );
};

export const formatTimeLeft = (movie, progress) => {
  const total = parseMinutes(movie.duration);
  if (!total) return "";
  const left = Math.max(Math.round(total * (1 - progress)), 1);
  const hours = Math.floor(left / 60);
  const minutes = left % 60;
  if (hours === 0) return `${minutes}m left`;
  return minutes === 0 ? `${hours}h left` : `${hours}h ${minutes}m left`;
};
