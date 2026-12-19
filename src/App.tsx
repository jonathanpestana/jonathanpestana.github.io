import { useGlassLight } from "./hooks/useGlassLight";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { Timeline } from "./components/Timeline";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import pt from "./content/pt-BR";
import english from "./content/en";
export function App({ en }: { en: boolean }) {
  useGlassLight();
  const t = en ? english : pt;
  return (
    <>
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <Header t={t} />
      <main id="content" className="wrap">
        <Hero t={t} />
        <Highlights t={t} />
        <Timeline t={t} />
        <Skills t={t} />
        <Education t={t} />
        <Contact t={t} />
        <Footer t={t} />
      </main>
    </>
  );
}
