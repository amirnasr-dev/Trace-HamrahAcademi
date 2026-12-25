import { useLanguageStore } from "../app/languageStore";

export function LanguageToggle() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  const next = language === "fa" ? "en" : "fa";
  const label = next === "en" ? "EN — تغییر زبان به انگلیسی" : "FA — Switch language to Persian";

  return (
    <button
      type="button"
      className="action action-outline language-toggle"
      aria-label={label}
      title={label}
      onClick={() => setLanguage(next)}
    >
      <span lang="en" dir="ltr">
        {next === "en" ? "EN" : "FA"}
      </span>
    </button>
  );
}
