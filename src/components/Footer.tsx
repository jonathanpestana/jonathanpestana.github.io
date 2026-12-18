import type { Props } from "../content/profile";
import { ArrowUp } from "lucide-react";
export function Footer({ t }: Props) {
  return (
    <footer className="flex justify-between">
      <span>© {new Date().getFullYear()} Jonathan Pestana</span>
      <a href="#inicio">
        {t.top} <ArrowUp />
      </a>
    </footer>
  );
}
