import { createContext, useContext, useEffect, useState } from "react";
import { THEME, THEME_STORAGE_KEY } from "@/constants";

// ─── Context ──────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);

// ─── Helper ───────────────────────────────────────────────────────────────
function getInitialTheme() {
  // 1. Saved preference
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === THEME.DARK || saved === THEME.LIGHT) return saved;

  // 2. System preference
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return THEME.DARK;
  }

  return THEME.LIGHT;
}

// ─── Provider ─────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply / remove "dark" class on <html>
  useEffect(() => {
    const root = document.documentElement;

    if (theme === THEME.DARK) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  // Listen for system preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e) => {
      // Only follow system if user hasn't manually set a preference
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (!saved) {
        setTheme(e.matches ? THEME.DARK : THEME.LIGHT);
      }
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () =>
    setTheme((prev) => (prev === THEME.DARK ? THEME.LIGHT : THEME.DARK));

  const isDark = theme === THEME.DARK;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
