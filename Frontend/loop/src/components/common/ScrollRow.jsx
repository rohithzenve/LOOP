import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ScrollRow({ children, itemCount }) {
  const rowRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setEdge({
      start: row.scrollLeft <= 4,
      end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge, itemCount]);

  const scrollRow = (direction) => {
    const row = rowRef.current;
    row.scrollBy({
      left: direction * row.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div className="group/row relative">
      {!edge.start && (
        <button
          onClick={() => scrollRow(-1)}
          aria-label="Scroll left"
          className="absolute left-0 top-0 z-20 hidden h-full w-14 items-center justify-start bg-linear-to-r from-background to-transparent pl-2 opacity-0 transition group-hover/row:opacity-100 md:flex"
        >
          <ChevronLeft size={32} />
        </button>
      )}

      <div
        ref={rowRef}
        onScroll={updateEdge}
        className="no-scrollbar flex snap-x scroll-px-6 gap-4 overflow-x-auto scroll-smooth px-6 py-2 md:scroll-px-14 md:px-14"
      >
        {children}
      </div>

      {!edge.end && (
        <button
          onClick={() => scrollRow(1)}
          aria-label="Scroll right"
          className="absolute right-0 top-0 z-20 hidden h-full w-14 items-center justify-end bg-linear-to-l from-background to-transparent pr-2 opacity-0 transition group-hover/row:opacity-100 md:flex"
        >
          <ChevronRight size={32} />
        </button>
      )}
    </div>
  );
}
