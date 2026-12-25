import { TranslateIcon } from "@phosphor-icons/react";
import { useLanguageStore } from "../app/languageStore";

export function LanguageToggle() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  const next = language === "fa" ? "en" : "fa";
  const label = next === "en" ? "EN — تغییر زبان به انگلیسی" : "فا — Switch language to Persian";

  return (
    <button
      type="button"
      className="action action-outline language-toggle"
      aria-label={label}
      title={label}
      onClick={() => setLanguage(next)}
    >
      <TranslateIcon aria-hidden="true" size={20} />
      <span lang={next} dir={next === "fa" ? "rtl" : "ltr"}>
        {next === "en" ? "EN" : "فا"}
      </span>
    </button>
  );
}
