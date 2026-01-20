"use client";

import { Theme, useTheme } from "@/contexts/theme-context";

type Themetype = "light" | "dark" | "system" | undefined;

export function ThemeToggle() {
  const { theme, setTheme: handleChangeTheme } = useTheme();

  const themes: Themetype[] = ["light", "dark", "system"];
  const currentIndex = themes.indexOf(theme || "system");
  const nextTheme = themes[(currentIndex + 1) % themes.length] as Theme;

  const themeEmojis: Record<string, string> = {
    light: "☀️",
    dark: "🌙",
    system: "🖥️",
  };

  return (
    <button
      onClick={() => handleChangeTheme?.(nextTheme)}
      className="rounded-lg p-2 text-sm font-medium transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
      aria-label="Toggle theme"
      title={`Current: ${theme || "system"}`}
    >
      {themeEmojis[theme || "system"]}
    </button>
  );
}
