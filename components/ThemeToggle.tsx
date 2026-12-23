"use client";

// Button that switches between light and dark mode and remembers the choice.
// The label is chosen by CSS (dark: styles), so the button needs no state and
// always matches the theme the page was painted with.
export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme then lasts until the page is reloaded.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="text-sm underline"
      aria-label="Switch between light and dark mode"
    >
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </button>
  );
}
