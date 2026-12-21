import "./os.css";
import "./editorial.css";
import "./products.css";
import "./os";
import { initStory } from "./story";
import { details } from "./details";

initStory();
details();

const language = document.querySelector<HTMLAnchorElement>(".language")!;
const alternate = language.pathname;
const destinations = [
  "contato",
  "trajetoria",
  "laboratorio",
  "jim",
  "cloudwalk",
  "projetos",
  "onda",
];
function syncLanguage() {
  const current = destinations.find(
    (id) =>
      document.getElementById(id)!.getBoundingClientRect().top <
      innerHeight * 0.42,
  );
  language.href = alternate + (current ? "#" + current : "");
}
language.addEventListener("focus", syncLanguage);
language.addEventListener("pointerenter", syncLanguage);
language.addEventListener("click", syncLanguage);
