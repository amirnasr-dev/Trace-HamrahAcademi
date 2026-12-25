import { create } from "zustand";

export type Language = "fa" | "en";
const storageKey = "trace-language";

function readLanguage(): Language {
  try {
    return window.localStorage.getItem(storageKey) === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  language: readLanguage(),
  setLanguage: (language) => {
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // Language switching works in the current session without storage.
    }
    set({ language });
  },
}));

export function initializeLanguage() {
  const apply = (language: Language) => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  };
  apply(useLanguageStore.getState().language);
  useLanguageStore.subscribe(({ language }) => apply(language));
}
