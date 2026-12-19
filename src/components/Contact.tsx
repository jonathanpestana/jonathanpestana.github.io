import { GlassSurface } from "./GlassSurface";
import type { Props } from "../content/profile";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { linkedin, email } from "../content/profile";
import { Resume } from "./Resume";
export function Contact({ t }: Props) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <section id="contato">
      <h2>{t.talk}</h2>
      <p>{t.contactText}</p>
      <div className="actions">
        <a className="cta primary" href={"mailto:" + email}>
          <GlassSurface />
          <Mail />
          {email}
        </a>
        <button
          className="cta glass"
          aria-label={t.copy}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              setCopied(true);
            } catch {
              window.prompt("Email", email);
            }
          }}
        >
          <GlassSurface />
          {copied ? <Check /> : <Copy />}
        </button>
        <a className="cta glass" href={linkedin}>
          <GlassSurface />
          LinkedIn <ArrowUpRight />
        </a>
        <Resume t={t} />
      </div>
      <p role="status">{copied ? t.copied : ""}</p>
    </section>
  );
}
