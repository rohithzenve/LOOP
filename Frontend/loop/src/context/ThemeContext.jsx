import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";

const ThemeContext = createContext(null);

const getInitialTheme = () =>
  localStorage.getItem(STORAGE_KEYS.THEME) || "dark";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
