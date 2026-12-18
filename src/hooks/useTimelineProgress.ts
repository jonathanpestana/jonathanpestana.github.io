import { useEffect, useRef } from "react";
import { useScroll, useTransform, useReducedMotion } from "motion/react";
export function useTimelineProgress() {
  const reduced = useReducedMotion();
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 65%", "end 55%"],
  });
  const beamY = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);
  useEffect(() => {
    const track = timeline.current;
    if (!track || reduced) return;
    const dots = Array.from(
      track.querySelectorAll<HTMLElement>(".timeline-dot"),
    );
    let stops: number[] = [];
    function update(progress: number) {
      dots.forEach((dot, i) => {
        const reached = progress >= stops[i];
        dot.classList.toggle("reached", reached);
        dot.classList.toggle(
          "current",
          reached && progress < (stops[i + 1] ?? Infinity),
        );
      });
    }
    // On narrow screens markers align with the company, not the card center.
    const observer = new ResizeObserver(() => {
      const top = track.getBoundingClientRect().top;
      stops = dots.map((dot) => {
        const rect = dot.getBoundingClientRect();
        return (rect.top + rect.height / 2 - top) / track.offsetHeight;
      });
      update(scrollYProgress.get());
    });
    observer.observe(track);
    dots.forEach((dot) => observer.observe(dot.parentElement!));
    const unsubscribe = scrollYProgress.on("change", update);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [scrollYProgress, reduced]);
  return { timeline, scrollYProgress, beamY, reduced };
}
