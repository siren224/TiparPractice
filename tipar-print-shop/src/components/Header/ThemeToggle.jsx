import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Сменить тему"
      className="flex h-10 w-10 items-center justify-center rounded-lg border bg-surface text-ink cursor-pointer hover:bg-surface-2 transition"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}

export default ThemeToggle;
