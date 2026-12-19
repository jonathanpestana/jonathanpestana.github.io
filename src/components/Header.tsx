import { GlassSurface } from "./GlassSurface";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ids, type Props } from "../content/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
export function Header({ t }: Props) {
  const active = useActiveSection();
  const reduced = useReducedMotion();
  const { dark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const en = t.locale === "en";
  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus({ preventScroll: true });
    function outside(event: Event) {
      if (
        event.target instanceof Node &&
        !nav.current?.contains(event.target) &&
        !button.current?.contains(event.target)
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header>
      <div className="wrap bar flex items-center justify-between">
        <a className="brand" href="#inicio" aria-label="Jonathan Pestana" />
        <nav
          ref={nav}
          id="navigation"
          aria-label={t.navigation}
          className={"glass flex " + (open ? "open" : "")}
        >
          <GlassSurface />
          {ids.map((id, i) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={active === i ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {active === i && (
                <motion.span
                  aria-hidden="true"
                  className="selection"
                  layoutId="active-tab"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 450, damping: 33 }
                  }
                >
                  <GlassSurface />
                </motion.span>
              )}
              <span className="relative">{t.nav[id]}</span>
            </a>
          ))}
        </nav>
        <div className="tools glass flex items-center">
          <GlassSurface />
          <a
            href={en ? "/" : "/en/"}
            aria-label={(en ? "PT — " : "EN — ") + t.language}
            hrefLang={en ? "pt-BR" : "en"}
            onClick={(e) => {
              e.currentTarget.hash = location.hash;
              try {
                localStorage.lang = en ? "pt-BR" : "en";
              } catch {
                /* URL remains authoritative */
              }
            }}
          >
            {en ? "PT" : "EN"}
          </a>
          <button onClick={toggleTheme} aria-label={dark ? t.light : t.dark}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            ref={button}
            className="hamb"
            aria-expanded={open}
            aria-label="Menu"
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
