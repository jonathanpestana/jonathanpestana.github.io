import { useEffect, useState } from "react";
import { ids } from "../content/profile";
export function useActiveSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const root = document.documentElement;
    const sections = ids.map((id) => document.getElementById(id)!);
    let stops: number[] = [],
      bottom = 0,
      current = -1;
    function update() {
      const y = window.scrollY;
      const next =
        y >= bottom
          ? ids.length - 1
          : Math.max(0, stops.filter((top) => top <= y).length - 1);
      root.classList.toggle("scrolled", y > 40);
      if (next !== current) {
        current = next;
        setActive(next);
      }
    }
    function measure() {
      stops = sections.map(
        (section) =>
          section.getBoundingClientRect().top +
          window.scrollY -
          innerHeight * 0.36,
      );
      bottom = root.scrollHeight - innerHeight - 4;
      update();
    }
    const sizes = new ResizeObserver(measure);
    [document.body, ...sections].forEach((el) => sizes.observe(el));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      sizes.disconnect();
      root.classList.remove("scrolled");
    };
  }, []);
  return active;
}
