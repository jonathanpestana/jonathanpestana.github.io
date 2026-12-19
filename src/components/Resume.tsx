import { GlassSurface } from "./GlassSurface";
import { ChevronDown, Download, Headphones, Smartphone } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Props } from "../content/profile";

export function Resume({ t }: Props) {
  const english = t.locale === "en";
  const options = [
    {
      label: t.flutterResume,
      icon: Smartphone,
      file: english ? "Flutter-EN" : "Flutter-PT",
    },
    {
      label: t.supportResume,
      icon: Headphones,
      file: english ? "Support-EN" : "Suporte-PT",
    },
  ];
  const root = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = root.current;
    if (!details) return;
    const dismiss = (event: Event) => {
      if (
        event.target instanceof Node &&
        details.open &&
        !details.contains(event.target)
      ) {
        details.open = false;
      }
    };
    const position = () => {
      if (!details.open) return;
      const panel = details.querySelector<HTMLElement>(".resume-options")!;
      const rect = details.getBoundingClientRect();
      const margin = 12;
      const center = rect.left + (rect.width - panel.offsetWidth) / 2;
      const left = Math.max(
        margin,
        Math.min(
          center,
          document.documentElement.clientWidth - panel.offsetWidth - margin,
        ),
      );
      panel.style.left = left - rect.left + "px";
      const above =
        rect.top - (document.querySelector("header")?.offsetHeight ?? 0);
      const below = window.innerHeight - rect.bottom;
      panel.classList.toggle(
        "above",
        below < panel.offsetHeight + margin && above > below,
      );
    };
    details.addEventListener("toggle", position);
    window.addEventListener("resize", position);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      details.removeEventListener("toggle", position);
      window.removeEventListener("resize", position);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  function close() {
    if (root.current) {
      root.current.open = false;
      root.current.querySelector("summary")?.focus({ preventScroll: true });
    }
  }

  return (
    <details
      className="resume"
      ref={root}

      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) close();
      }}
    >
      <summary className="cta glass">
        <GlassSurface />
        {t.resume}
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="glass resume-options">
        <GlassSurface />
        {options.map(({ label, icon: Icon, file }) => (
          <a
            key={file}
            href={"/Jonathan-Pestana-" + file + ".pdf"}
            download
            onClick={close}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
            <Download aria-hidden="true" />
          </a>
        ))}
      </div>
    </details>
  );
}
