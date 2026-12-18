import { useEffect, useState } from "react";
export function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(
    () => setDark(document.documentElement.dataset.theme === "dark"),
    [],
  );
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.theme = next;
    } catch {
      /* Private browsing can disable storage. */
    }
  }
  return { dark, toggleTheme };
}
