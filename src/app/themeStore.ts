import { create } from "zustand";

type Theme = "dark" | "light";

const storageKey = "trace-theme";

function readTheme(): Theme {
  try {
    return window.localStorage.getItem(storageKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: readTheme(),
  toggleTheme: () =>
    set(({ theme }) => {
      const next = theme === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // The current session can still switch themes if storage is unavailable.
      }
      return { theme: next };
    }),
}));

export function initializeTheme() {
  const applyTheme = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
  };
  applyTheme(useThemeStore.getState().theme);
  useThemeStore.subscribe(({ theme }) => applyTheme(theme));
}
