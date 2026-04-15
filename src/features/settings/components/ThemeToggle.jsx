import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { THEME } from "@/constants";

// ─── Segmented 3-way toggle: Light / System / Dark ────────────────────────
export default function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme();

  const options = [
    { value: THEME.LIGHT, icon: Sun, label: "Light" },
    { value: "system", icon: Monitor, label: "System" },
    { value: THEME.DARK, icon: Moon, label: "Dark" },
  ];

  // Simple toggle (light ↔ dark) — "system" just calls toggle
  function handleSelect(val) {
    if (val === "system") {
      // Remove saved pref so system takes over
      localStorage.removeItem("dashify-theme");
      const systemDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      document.documentElement.classList.toggle("dark", systemDark);
      return;
    }
    if (val !== theme) toggleTheme();
  }

  const active = theme;

  return (
    <div
      className="inline-flex items-center gap-0.5 p-1 rounded-xl
                    bg-neutral-100 dark:bg-neutral-800
                    border border-neutral-200 dark:border-neutral-700"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = active === opt.value;

        return (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            aria-label={opt.label}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                       text-sm font-medium transition-colors duration-150 z-10"
          >
            {/* Active pill */}
            {isActive && (
              <motion.div
                layoutId="theme-toggle-pill"
                className="absolute inset-0 rounded-lg
                           bg-white dark:bg-neutral-700
                           shadow-sm border border-neutral-200 dark:border-neutral-600"
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            )}

            <Icon
              size={14}
              className={[
                "relative z-10 transition-colors duration-150",
                isActive
                  ? "text-neutral-800 dark:text-neutral-100"
                  : "text-neutral-400 dark:text-neutral-500",
              ].join(" ")}
            />
            <span
              className={[
                "relative z-10 transition-colors duration-150 hidden sm:inline",
                isActive
                  ? "text-neutral-800 dark:text-neutral-100"
                  : "text-neutral-400 dark:text-neutral-500",
              ].join(" ")}
            >
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
