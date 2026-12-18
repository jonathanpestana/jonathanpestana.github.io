import type { Props } from "../content/profile";
import { Download } from "lucide-react";
export function Resume({ t }: Props) {
  return (
    <a
      className="cta glass"
      download
      href={
        t.locale === "en"
          ? "/Jonathan-Pestana-EN.pdf"
          : "/Jonathan-Pestana-PT.pdf"
      }
    >
      {t.resume}
      <Download />
    </a>
  );
}
