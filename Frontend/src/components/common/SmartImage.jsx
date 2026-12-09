import { useState } from "react";

export default function SmartImage({ src, alt, className = "" }) {
  const [status, setStatus] = useState("loading");

  const isLoading = status === "loading";
  const isLoaded = status === "loaded";
  const hasError = status === "error";

  function handleImageLoad() {
    setStatus("loaded");
  }

  function handleImageError() {
    setStatus("error");
  }

  let placeholderClass =
    "absolute inset-0 grid place-items-center p-3 text-center";
  if (isLoading) {
    placeholderClass += " animate-pulse";
  }

  let imageClass = "h-full w-full object-cover transition-opacity duration-500";
  if (isLoaded) {
    imageClass += " opacity-100";
  } else {
    imageClass += " opacity-0";
  }
  if (className) {
    imageClass += " " + className;
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-card">
      {!isLoaded && (
        <div className={placeholderClass}>
          <span className="font-serif text-sm font-bold uppercase tracking-widest text-primary/80">
            {alt}
          </span>
        </div>
      )}

      {!hasError && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={handleImageLoad}
          onError={handleImageError}
          className={imageClass}
        />
      )}
    </div>
  );
}
