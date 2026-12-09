const poster = (seed) => `https://picsum.photos/seed/${seed}/400/600`;
const banner = (seed) => `https://picsum.photos/seed/${seed}/1600/700`;

const types = ["movie", "movie", "series", "show"];
const certificates = ["U/A", "A", "U", "U/A", "R"];
const genreSets = [
  ["Action", "Thriller"],
  ["Drama", "Romance"],
  ["Comedy", "Drama"],
  ["Sci-Fi", "Adventure"],
  ["Crime", "Drama"],
  ["Horror", "Thriller"],
  ["Mystery", "Thriller"],
  ["Action", "Adventure"],
];
const showGenreSets = [
  ["Drama", "Family"],
  ["Reality", "Entertainment"],
  ["Drama", "Sports"],
  ["Comedy", "Family"],
  ["Reality", "Music"],
];
const languageSets = [
  ["Tamil"],
  ["Hindi"],
  ["English"],
  ["Tamil", "Telugu"],
  ["Tamil", "Hindi", "English"],
  ["Telugu"],
  ["Malayalam", "Tamil"],
  ["English", "Hindi"],
];
const channels = [
  "SUN TV",
  "Star TV",
  "Colors TV",
  "Vijay TV",
  "Zee TV",
];
const kidsChannels = ["Toon Time", "Kids Zone"];
const directors = [
  "Arun Prakash",
  "Nishanth",
  "Karthi",
  "Ravi ",
  "Imran ",
];
const leads = [
  "Vikram ",
  "Meera ",
  "Sathish ",
  "Priya ",
  "Arjun ",
  " Devi",
  "Darman",
  "Saran",
];

const adultTitles = [
  "Midnight Harbor",
  "Iron Valley",
  "Paper Crown",
  "Silent Rain",
  "The Third Door",
  "Ashes of Dawn",
  "Dark Tide",
  "Velvet Road",
  "Last Train Home",
  "Glass Garden",
  "Wild Pursuit",
  "Crimson Gate",
  "Echo Lane",
  "The Long Night",
  "Broken Compass",
  "Summer of Smoke",
  "Hollow City",
  "Golden Hour",
  "Black Orchid",
  "Northern Lights",
  "The Quiet Hand",
  "Storm Chasers",
  "Red Dust",
  "Fading Lights",
];

const kidsTitles = [
  "Bubble Bees",
  "Tiny Dino Club",
  "Chotta beem",
  "Magic Crayon",
  "Space Pup",
  "Jungle School",
  "Rainbow Train",
  "Moon Bunny",
];

const kidsGenreSets = [
  ["Cartoon", "Adventure"],
  ["Kids", "Educational"],
  ["Cartoon", "Animation"],
];

const getDuration = (type, index) => {
  if (type === "movie")
    return `${1 + (index % 2)}h ${10 + ((index * 7) % 50)}m`;
  if (type === "series") return `${6 + (index % 5)} Episodes`;
  return `${12 + index} Episodes`;
};

const getAddedDate = (index) =>
  `2026-11-${String(1 + ((index * 5) % 28)).padStart(2, "0")}`;

const adultMovies = adultTitles.map((title, i) => {
  const type = types[i % types.length];
  const isShow = type === "show";
  const genres = isShow
    ? showGenreSets[i % showGenreSets.length]
    : genreSets[i % genreSets.length];
  const id = `x${i + 1}`;

  return {
    id,
    title,
    type,
    certificate: certificates[i % certificates.length],
    kids: false,
    year: 2022 + (i % 5),
    duration: getDuration(type, i),
    genres,
    languages: languageSets[i % languageSets.length],
    rating: Number((6.4 + ((i * 7) % 24) / 10).toFixed(1)),
    director: directors[i % directors.length],
    cast: [leads[i % leads.length], leads[(i + 3) % leads.length]],
    description: `A ${genres[0].toLowerCase()} story with a ${genres[1].toLowerCase()} edge that keeps you guessing till the last scene.`,
    poster: poster(id),
    banner: banner(`${id}-banner`),
    channel: isShow ? channels[i % channels.length] : "",
    trending: i % 4 === 0,
    addedAt: getAddedDate(i),
  };
});

const kidsMovies = kidsTitles.map((title, i) => {
  const type = ["series", "movie", "show"][i % 3];
  const id = `xk${i + 1}`;

  return {
    id,
    title,
    type,
    certificate: "U",
    kids: true,
    year: 2024 + (i % 3),
    duration: getDuration(type, i),
    genres: kidsGenreSets[i % kidsGenreSets.length],
    languages: languageSets[i % languageSets.length],
    rating: Number((7 + ((i * 3) % 18) / 10).toFixed(1)),
    director: "Animation House",
    cast: ["Voice Cast"],
    description: "A fun and colorful adventure made for little ones.",
    poster: poster(id),
    banner: banner(`${id}-banner`),
    channel: type === "show" ? kidsChannels[i % kidsChannels.length] : "",
    trending: i % 3 === 0,
    addedAt: getAddedDate(i + 2),
  };
});

export const mockExtraMovies = [...adultMovies, ...kidsMovies];
