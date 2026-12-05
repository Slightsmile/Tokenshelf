"use client";

import { useTheme } from "next-themes";
import Icon from "./Icon";

export default function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      aria-label="Toggle dark mode"
      title="Toggle theme"
      className="grid h-10 w-10 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:h-5 [&_svg]:w-5"
    >
      <Icon name="sun" className="hidden dark:block" />
      <Icon name="moon" className="block dark:hidden" />
    </button>
  );
}
