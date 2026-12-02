import { useState } from "react";

export default function SmartImage({ src, alt, className = "" }) {
  const [status, setStatus] = useState("loading");

  return (
    <div className="relative h-full w-full overflow-hidden bg-card">
      {status !== "loaded" && (
        <div
          className={`absolute inset-0 grid place-items-center p-3 text-center ${
            status === "loading" ? "animate-pulse" : ""
          }`}
        >
          <span className="font-serif text-sm font-bold uppercase tracking-widest text-primary/80">
            {alt}
          </span>
        </div>
      )}
      {status !== "error" && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
}
