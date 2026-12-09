import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { useTheme } from "../../context/ThemeContext";
import DockItem from "./DockItem";
import ProfileSwitcher from "./ProfileSwitcher";

export default function Sidebar() {
  const { navItems } = useProfile();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-2">
      <nav className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-line bg-card/80 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:gap-2 sm:px-3 sm:py-2">
        {navItems.map((item) => (
          <DockItem
            key={item.key}
            to={item.path}
            icon={item.icon}
            label={item.label}
          />
        ))}

        <span className="mx-1 h-7 w-px bg-line sm:mx-2" />

        <motion.button
          onClick={toggleTheme}
          whileHover={{ y: -5, rotate: 20 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle theme"
          className="rounded-full px-2.5 py-2.5 text-muted hover:bg-line hover:text-foreground sm:px-5 sm:py-3"
        >
          {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
        </motion.button>

        <ProfileSwitcher />
      </nav>
    </div>
  );
}
