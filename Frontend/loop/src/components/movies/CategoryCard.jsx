import { Link } from "react-router-dom";
import { categoryPath } from "../../utils/categoryHelpers";

const LANGUAGE_LETTERS = {
  Tamil: "த",
  English: "E",
  Hindi: "ह",
  Telugu: "త",
  Kannada: "ಕ",
  Malayalam: "മ",
  Marathi: "म",
  Bengali: "ব",
  Gujarati: "ગ",
  Odia: "ଓ",
  Korean: "한",
  Japanese: "日",
};

function getFirstLetter(text) {
  const letters = Array.from(text);
  return letters[0];
}

function getWatermarkLetter(card) {
  const isLanguage = card.kind === "languages" || card.kind === "language";

  if (isLanguage && LANGUAGE_LETTERS[card.name]) {
    return LANGUAGE_LETTERS[card.name];
  }

  return getFirstLetter(card.name);
}

export default function CategoryCard({ card, fluid }) {
  let sizeClass = "w-56 shrink-0 md:w-64";
  if (fluid) {
    sizeClass = "w-full";
  }

  let countText = card.count + " titles";
  if (card.count === 1) {
    countText = "1 title";
  }

  let subTitle = null;
  if (card.label !== card.name) {
    subTitle = <p className="text-sm text-muted">{card.name}</p>;
  }

  return (
    <Link
      to={categoryPath(card.kind, card.name)}
      className={
        "group relative block aspect-video overflow-hidden rounded-xl border border-line bg-card transition-colors duration-300 hover:border-primary focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
        sizeClass
      }
    >
      <span className="pointer-events-none absolute -right-2 -top-4 select-none text-[9rem] font-black leading-none text-primary opacity-10 transition-opacity duration-300 group-hover:opacity-25">
        {getWatermarkLetter(card)}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="truncate text-xl font-bold text-foreground">
          {card.label}
        </p>
        {subTitle}
        <p className="mt-1 text-xs uppercase tracking-widest text-muted">
          {countText}
        </p>
      </div>
    </Link>
  );
}