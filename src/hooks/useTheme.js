import { useEffect, useState } from "react";

const STORAGE_KEY = "dashboard-theme";
const THEME_EVENT = "dashboard-theme-change";

function getStoredTheme(defaultTheme) {
  if (typeof window === "undefined") {
    return defaultTheme;
  }

  const savedTheme = window.localStorage.getItem(STORAGE_KEY);
  return savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : defaultTheme;
}

export default function useTheme(defaultTheme = "dark") {
  const [theme, setTheme] = useState(() => getStoredTheme(defaultTheme));

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, theme);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const syncThemeFromStorage = () => {
      setTheme(getStoredTheme(defaultTheme));
    };

    const syncThemeFromCustomEvent = (event) => {
      const nextTheme = event?.detail;
      if (nextTheme === "dark" || nextTheme === "light") {
        setTheme(nextTheme);
      }
    };

    window.addEventListener("storage", syncThemeFromStorage);
    window.addEventListener(THEME_EVENT, syncThemeFromCustomEvent);

    return () => {
      window.removeEventListener("storage", syncThemeFromStorage);
      window.removeEventListener(THEME_EVENT, syncThemeFromCustomEvent);
    };
  }, [defaultTheme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return {
    theme,
    isDark: theme === "dark",
    toggleTheme,
  };
}
