import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useReducedMotion } from "motion/react";
import { git, linkedin } from "../content/profile";
import { Resume } from "./Resume";
export function Hero({ t }: Props) {
  const reduced = useReducedMotion();
  return (
    <section id="inicio" className="hero">
      <div className="hero-copy">
        <span className="glass status">
          <GlassSurface />
          <i />
          {t.available}
        </span>
        <h1>Jonathan Pestana</h1>
        <p className="subtitle">{t.subtitle}</p>
        <p className="intro">{t.intro}</p>
        <div className="actions">
          <a className="cta primary" href="#experiencia">
            <GlassSurface />
            {t.experience}
          </a>
          <Resume t={t} />
        </div>
        <div className="socials">
          <a href={git} aria-label="GitHub" title="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={linkedin} aria-label="LinkedIn" title="LinkedIn">
            <FaLinkedin aria-hidden="true" />
          </a>
        </div>
      </div>
      <div
        className="art"
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--turn",
            ((e.clientX - r.left) / r.width - 0.5) * 28 + "deg",
          );
        }}
        onPointerLeave={(e) =>
          e.currentTarget.style.setProperty("--turn", "0deg")
        }
      >
        <img
          src="/flutter.webp"
          width="1000"
          height="1128"
          alt=""
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
