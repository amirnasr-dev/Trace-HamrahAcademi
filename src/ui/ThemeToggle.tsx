import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useThemeStore } from "../app/themeStore";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isLight = theme === "light";
  const label = isLight ? "فعال کردن تم تیره" : "فعال کردن تم روشن";

  return (
    <button
      type="button"
      className="action action-outline theme-toggle"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      {isLight ? <MoonIcon aria-hidden="true" size={21} /> : <SunIcon aria-hidden="true" size={21} />}
    </button>
  );
}
