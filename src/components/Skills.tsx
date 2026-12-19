import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";
export function Skills({ t }: Props) {
  return (
    <section id="skills">
      <h2>{t.skills}</h2>
      <div className="card grid lg:grid-cols-3 gap-6">
        <GlassSurface />
        {t.groups.map(([title, ...skills]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="tags">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
