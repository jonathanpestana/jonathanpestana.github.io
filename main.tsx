import { Surface } from "./Surface";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Moon,
  Sun,
  Menu,
  X,
  Download,
  Mail,
  Copy,
  Check,
  Smartphone,
  Headphones,
  ShieldCheck,
  ArrowUp,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import "@fontsource-variable/manrope";
import "./style.css";

const git = "https://github.com/jonathanpestana",
  linkedin = "https://www.linkedin.com/in/jonathanpestana/",
  email = "jhoo.alves@hotmail.com";
const ids = ["inicio", "experiencia", "projetos", "contato"];
function App() {
  const [en, lang] = useState(localStorage.lang === "en");
  const [dark, theme] = useState(
    localStorage.theme
      ? localStorage.theme === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches,
  );
  const [open, menu] = useState(false),
    [active, activate] = useState(0),
    [copied, copy] = useState(false);
  const reduced = useReducedMotion();
  const l = (pt: string, eng: string) => (en ? eng : pt);
  const labels = en
    ? ["Home", "Experience", "Projects", "Contact"]
    : ["Início", "Experiência", "Projetos", "Contato"];
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
    localStorage.lang = en ? "en" : "pt";
  }, [en]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const root = document.documentElement;
    const sections = ids.map((id) => document.getElementById(id)!);
    let stops: number[] = [],
      bottom = 0,
      current = -1;
    function update() {
      const y = window.scrollY;
      const next =
        y >= bottom
          ? 3
          : Math.max(0, stops.filter((top) => top <= y).length - 1);
      root.classList.toggle("scrolled", y > 40);
      if (next !== current) {
        current = next;
        activate(next);
      }
    }
    function measure() {
      stops = sections.map(
        (section) =>
          section.getBoundingClientRect().top +
          window.scrollY -
          innerHeight * 0.36,
      );
      bottom = root.scrollHeight - innerHeight - 4;
      update();
    }
    const sizes = new ResizeObserver(measure);
    [document.body, ...sections].forEach((el) => sizes.observe(el));
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") menu(false);
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      sizes.disconnect();
      root.classList.remove("scrolled");
      window.removeEventListener("keydown", escape);
    };
  }, []);
  const roles = [
    {
      icon: Headphones,
      name: "Support Engineer I",
      date: l("Out 2023 — Set 2024", "Oct 2023 — Sep 2024"),
      text: l(
        "Atendi clientes da InfinitePay pelo Intercom. Investigava incidentes, documentava falhas e acompanhava cada caso com Produto e Engenharia até a resolução.",
        "I supported InfinitePay customers through Intercom, investigated incidents and documented issues for Product and Engineering, following cases through resolution.",
      ),
      tags: ["Intercom", l("Gestão de incidentes", "Incident management")],
    },
    {
      icon: Smartphone,
      name: "Software Engineer I",
      date: l("Set 2024 — Mai 2026", "Sep 2024 — May 2026"),
      text: l(
        "Após uma seleção interna, passei a desenvolver recursos para Android e iOS na InfinitePay e na JIM.com. Corrigi falhas em produção e escrevi testes unitários e de ponta a ponta.",
        "After an internal selection process, I built Android and iOS features for InfinitePay and JIM.com. I fixed production bugs and wrote unit and end-to-end tests.",
      ),
      tags: ["Flutter", "Dart", "BLoC", "Git", "APIs"],
    },
  ];
  const projects = [
    [
      "InfinitePay",
      l("Cadastro por CPF", "CPF registration"),
      l(
        "Refatorei o fluxo de cadastro. Em testes comparativos, a nova versão reduziu o tempo de cadastro e aumentou a taxa de conclusão. A equipe adotou o fluxo em produção.",
        "I refactored the registration flow. In comparative tests, the new version reduced signup time and increased completion rates. The team deployed it to production.",
      ),
      "https://www.infinitepay.io/",
    ],
    [
      "JIM.com",
      l("Dados da conta", "Account details"),
      l(
        "Desenvolvi funcionalidades para consultar, verificar e atualizar dados cadastrais em Flutter e Dart. Essa experiência também se estendeu à InfinitePay.",
        "I built Flutter and Dart features for viewing, verifying and updating account details in both JIM.com and InfinitePay.",
      ),
      "https://jim.com/",
    ],
  ];
  return (
    <>
      <header>
        <div className="wrap bar flex items-center justify-between">
          <a className="brand" href="#inicio" onClick={() => menu(false)}>
            <span className="sr-only">Jonathan Pestana</span>
          </a>
          <nav className={"glass flex " + (open ? "open" : "")}>
            <Surface panel={open} />
            {labels.map((x, i) => (
              <a
                key={i}
                aria-current={active === i ? "location" : undefined}
                href={"#" + ids[i]}
                onClick={() => menu(false)}
              >
                {active === i && (
                  <motion.span
                    aria-hidden="true"
                    className="selection"
                    layoutId="active-tab"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 33 }
                    }
                  >
                    <Surface tab />
                  </motion.span>
                )}
                <span className="relative">{x}</span>
              </a>
            ))}
          </nav>
          <div className="tools glass flex items-center">
            <Surface />
            <button
              onClick={() => lang(!en)}
              aria-label={l("Switch to English", "Mudar para português")}
            >
              {en ? "PT" : "EN"}
            </button>
            <button
              onClick={() => theme(!dark)}
              aria-label={
                dark
                  ? l("Tema claro", "Light theme")
                  : l("Tema escuro", "Dark theme")
              }
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="hamb"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => menu(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section id="inicio" className="hero">
          <div>
            <span className="glass status">
              <Surface />
              <i />
              {l("Disponível para trabalhar", "Available for work")}
            </span>
            <h1>Jonathan Pestana</h1>
            <p className="subtitle">
              {l(
                "Desenvolvedor Flutter e Support Engineer",
                "Flutter Developer & Support Engineer",
              )}
            </p>
            <p className="intro">
              {l(
                "Na CloudWalk, passei do suporte da InfinitePay ao desenvolvimento de apps com Flutter e Dart.",
                "At CloudWalk, I moved from InfinitePay customer support to building mobile apps with Flutter and Dart.",
              )}
            </p>
            <div className="actions">
              <a className="cta primary" href="#experiencia">
                <Surface />
                {l("Ver experiência", "View experience")}
              </a>
              <a className="cta glass" href={git}>
                <Surface />
                GitHub <ArrowUpRight />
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
            <img src="/flutter.webp" alt="" fetchPriority="high" />
          </div>
        </section>
        <section id="experiencia">
          <h2>{l("Trajetória na CloudWalk", "My journey at CloudWalk")}</h2>
          <div className="timeline grid md:grid-cols-2">
            {roles.map(({ icon: Icon, name, date, text, tags }) => (
              <article key={name}>
                <div className="card">
                  <Surface card />
                  <div className="flex items-center gap-3">
                    <Icon />
                    <h3>{name}</h3>
                  </div>
                  <small>{date}</small>
                  <p>{text}</p>
                  <div className="tags">
                    {tags.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="note">
            {l(
              "Antes de entrar em tecnologia, trabalhei com atendimento ao público no Empório Rio das Ostras e no Supermercado Fluminense.",
              "Before moving into tech, I worked in customer service at Empório Rio das Ostras and Supermercado Fluminense.",
            )}
          </p>
        </section>
        <section id="projetos">
          <h2>{l("Projetos na CloudWalk", "Projects at CloudWalk")}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map(([name, topic, text, url], i) => (
              <motion.article
                key={name}
                initial={false}
                whileHover={reduced ? {} : { y: -4 }}
                className="card project"
              >
                <Surface card />
                <div className="flex items-center justify-between">
                  <strong>{name}</strong>
                  {i ? <Smartphone /> : <ShieldCheck />}
                </div>
                <h3>{topic}</h3>
                <p>{text}</p>
                <a href={url}>
                  {l("Conhecer o produto", "Visit product website")}{" "}
                  <ArrowUpRight />
                </a>
              </motion.article>
            ))}
          </div>
        </section>
        <section>
          <h2>{l("Formação e idiomas", "Education and languages")}</h2>
          <div className="card education grid md:grid-cols-3 gap-6">
            <Surface card />
            <div>
              <strong>Trybe · 2022–2023</strong>
              <p>{l("Desenvolvimento Web", "Web Development")}</p>
            </div>
            <div>
              <strong>UNOPAR · 2018–2020</strong>
              <p>
                {l("Tecnólogo em Logística", "Technology degree in Logistics")}
              </p>
            </div>
            <div>
              <strong>{l("Idiomas", "Languages")}</strong>
              <p>
                {l(
                  "Português nativo · Inglês intermediário",
                  "Native Portuguese · Intermediate English",
                )}
              </p>
            </div>
          </div>
        </section>
        <section id="contato">
          <h2>{l("Vamos conversar?", "Let’s talk")}</h2>
          <p>
            {l(
              "Moro em Miracema, RJ. Tenho disponibilidade imediata para trabalho remoto ou presencial e híbrido na região.",
              "Based in Miracema, Brazil. Available immediately for remote work or local on-site and hybrid roles.",
            )}
          </p>
          <div className="actions">
            <a className="cta primary" href={"mailto:" + email}>
              <Surface />
              <Mail />
              {email}
            </a>
            <button
              className="cta glass"
              aria-label={l("Copiar e-mail", "Copy email")}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  copy(true);
                  setTimeout(() => copy(false), 2000);
                } catch {
                  window.prompt("Email", email);
                }
              }}
            >
              <Surface />
              {copied ? <Check /> : <Copy />}
            </button>
            <a className="cta glass" href={linkedin}>
              <Surface />
              LinkedIn <ArrowUpRight />
            </a>
            <a
              className="cta glass"
              download
              href={
                en ? "/Jonathan-Pestana-EN.pdf" : "/Jonathan-Pestana-PT.pdf"
              }
            >
              <Surface />
              {l("Currículo", "Resume")}
              <Download />
            </a>
          </div>
        </section>
        <footer className="flex justify-between">
          <span>© {new Date().getFullYear()} Jonathan Pestana</span>
          <a href="#inicio">
            {l("Voltar ao topo", "Back to top")} <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
