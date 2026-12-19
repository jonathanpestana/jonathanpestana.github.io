import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";

export function Education({ t }: Props) {
  return (
    <section>
      <h2>{t.education}</h2>
      <div className="card education grid md:grid-cols-3 gap-6">
        <GlassSurface />
        <div>
          <strong>Trybe · 2022–2023</strong>
          <p>{t.web}</p>
        </div>
        <div>
          <strong>UNOPAR · 2018–2020</strong>
          <p>{t.logistics}</p>
        </div>
        <div>
          <strong>{t.languages}</strong>
          <p>{t.proficiency}</p>
        </div>
      </div>
    </section>
  );
}
