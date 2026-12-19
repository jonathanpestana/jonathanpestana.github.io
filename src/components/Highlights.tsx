import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../content/profile";
export function Highlights({ t }: Props) {
  const reduced = useReducedMotion();
  return (
    <section id="projetos">
      <h2>{t.highlights}</h2>
      <div className="grid lg:grid-cols-3 gap-6">
        {projects(t).map(({ id, name, topic, text, url, icon: Icon }) => (
          <motion.article
            key={id}
            initial={false}
            whileHover={reduced ? {} : { y: -4 }}
            className="card project"
          >
            <GlassSurface />
            <div className="flex items-center justify-between">
              <strong>{name}</strong>
              <Icon aria-hidden="true" />
            </div>
            <h3>{topic}</h3>
            <p>{text}</p>
            <a href={url}>
              {name} {t.instagram} <ArrowUpRight />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
