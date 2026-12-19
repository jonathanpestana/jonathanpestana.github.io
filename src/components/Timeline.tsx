import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";
import { motion } from "motion/react";
import { career } from "../content/profile";
import { useTimelineProgress } from "../hooks/useTimelineProgress";
export function Timeline({ t }: Props) {
  const { timeline, scrollYProgress, beamY, reduced } = useTimelineProgress();
  return (
    <section id="experiencia">
      <h2>{t.trajectory}</h2>
      <div className="timeline" ref={timeline}>
        <div className="rail" aria-hidden="true">
          <motion.div style={{ scaleY: scrollYProgress }} />
          <motion.span className="beam" style={{ y: beamY }} />
        </div>
        {career(t).map(
          ({ id, icon: Icon, name, company, date, text, tags }) => (
            <motion.article
              key={id}
              viewport={{ once: true, amount: 0.09 }}
              onViewportEnter={(entry) =>
                entry?.target.classList.add("entered")
              }
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="milestone">
                <strong>{company}</strong>
                <span>{date}</span>
              </div>
              <motion.div
                className="card"
                whileHover={reduced ? {} : { y: -4 }}
              >
                <GlassSurface />
                <div className="flex items-center justify-between gap-3">
                  <h3>{name}</h3>
                  <Icon className="shrink-0" aria-hidden="true" />
                </div>
                <p>{text}</p>
                <div className="tags">
                  {tags.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </motion.div>
            </motion.article>
          ),
        )}
      </div>
    </section>
  );
}
