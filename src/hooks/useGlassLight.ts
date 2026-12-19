import { useEffect } from "react";

// One listener pair for all surfaces. Scrolling never triggers a light update.
export function useGlassLight() {
  useEffect(() => {
    const reduced = matchMedia(
      "(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (prefers-contrast: more)",
    );
    let frame = 0;
    function light(event: PointerEvent) {
      if (reduced.matches || !(event.target instanceof Element)) return;
      if (event.type === "pointermove" && event.pointerType !== "mouse") return;
      const surface = event.target.closest(".cta, .glass, .card");
      const lens = surface?.querySelector<HTMLElement>(":scope > .optics");
      if (!lens) return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = lens.getBoundingClientRect();
        lens.style.setProperty(
          "--x",
          Math.round(event.clientX - rect.left) + "px",
        );
        lens.style.setProperty(
          "--y",
          Math.round(event.clientY - rect.top) + "px",
        );
      });
    }
    document.addEventListener("pointermove", light, { passive: true });
    document.addEventListener("pointerdown", light, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", light);
      document.removeEventListener("pointerdown", light);
    };
  }, []);
}
