import { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export default function DockItem({ to, icon, label }) {
  const [hovered, setHovered] = useState(false);

  const IconComponent = icon;

  function handleMouseEnter() {
    setHovered(true);
  }

  function handleMouseLeave() {
    setHovered(false);
  }

  function renderContent(navState) {
    const isActive = navState.isActive;
    const showLabel = hovered || isActive;

    let buttonClass =
      "flex items-center rounded-full px-2.5 py-2.5 sm:px-5 sm:py-3";
    if (isActive) {
      buttonClass += " bg-primary text-background";
    } else {
      buttonClass += " text-muted hover:bg-line hover:text-foreground";
    }

    return (
      <motion.span
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        onHoverStart={handleMouseEnter}
        onHoverEnd={handleMouseLeave}
        className={buttonClass}
      >
        <IconComponent size={22} strokeWidth={2.2} />

        <AnimatePresence initial={false}>
          {showLabel && (
            <motion.span
              initial={{ width: 0, opacity: 0, marginLeft: 0 }}
              animate={{ width: "auto", opacity: 1, marginLeft: 8 }}
              exit={{ width: 0, opacity: 0, marginLeft: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden overflow-hidden whitespace-nowrap text-sm font-medium sm:block"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    );
  }

  return (
    <NavLink
      to={to}
      end={to === "/"}
      aria-label={label}
      className="outline-none"
    >
      {renderContent}
    </NavLink>
  );
}
