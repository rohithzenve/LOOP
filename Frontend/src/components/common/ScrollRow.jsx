import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function updateArrows(row, setShowLeftArrow, setShowRightArrow) {
  if (!row) {
    return;
  }

  const isAtStart = row.scrollLeft <= 4;
  setShowLeftArrow(!isAtStart);

  const isAtEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
  setShowRightArrow(!isAtEnd);
}

export default function ScrollRow({ children, itemCount }) {
  const rowRef = useRef(null);

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  useEffect(() => {
    function handleResize() {
      updateArrows(rowRef.current, setShowLeftArrow, setShowRightArrow);
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return function () {
      window.removeEventListener("resize", handleResize);
    };
  }, [itemCount]);

  function handleScroll() {
    updateArrows(rowRef.current, setShowLeftArrow, setShowRightArrow);
  }

  function scrollLeft() {
    const row = rowRef.current;
    if (!row) return;

    row.scrollBy({
      left: -row.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  function scrollRight() {
    const row = rowRef.current;
    if (!row) return;

    row.scrollBy({
      left: row.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <div className="group/row relative">
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          aria-label="Scroll left"
          className="absolute left-0 top-0 z-20 hidden h-full w-14 items-center justify-start bg-linear-to-r from-background to-transparent pl-2 opacity-0 transition group-hover/row:opacity-100 md:flex"
        >
          <ChevronLeft size={32} />
        </button>
      )}

      <div
        ref={rowRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x scroll-px-6 gap-4 overflow-x-auto scroll-smooth px-6 py-2 md:scroll-px-14 md:px-14"
      >
        {children}
      </div>

      {showRightArrow && (
        <button
          onClick={scrollRight}
          aria-label="Scroll right"
          className="absolute right-0 top-0 z-20 hidden h-full w-14 items-center justify-end bg-linear-to-l from-background to-transparent pr-2 opacity-0 transition group-hover/row:opacity-100 md:flex"
        >
          <ChevronRight size={32} />
        </button>
      )}
    </div>
  );
}
