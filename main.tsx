import { Surface } from "./Surface";
import { useState, useEffect, useRef } from "react";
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
  Users,
  Building2,
  ArrowUp,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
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
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 65%", "end 55%"],
  });
  const beamY = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);
  useEffect(() => {
    const track = timeline.current;
    if (!track || reduced) return;
    const dots = Array.from(
      track.querySelectorAll<HTMLElement>(".timeline-dot"),
    );
    let stops: number[] = [];
    function update(progress: number) {
      dots.forEach((dot, i) => {
        const reached = progress >= stops[i];
        dot.classList.toggle("reached", reached);
        dot.classList.toggle(
          "current",
          reached && progress < (stops[i + 1] ?? Infinity),
        );
      });
    }
    // On narrow screens markers align with the company, not the card center.
    const observer = new ResizeObserver(() => {
      const top = track.getBoundingClientRect().top;
      stops = dots.map((dot) => {
        const rect = dot.getBoundingClientRect();
        return (rect.top + rect.height / 2 - top) / track.offsetHeight;
      });
      update(scrollYProgress.get());
    });
    observer.observe(track);
    dots.forEach((dot) => observer.observe(dot.parentElement!));
    const unsubscribe = scrollYProgress.on("change", update);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [scrollYProgress, reduced, en]);
  const l = (pt: string, eng: string) => (en ? eng : pt);
  const labels = en
    ? ["Home", "Experience", "Highlights", "Contact"]
    : ["Início", "Experiência", "Destaques", "Contato"];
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
      icon: Users,
      name: l("Atendimento ao cliente", "Customer service"),
      date: "2012–2016 · 2018–2022",
      company: l("Varejo", "Retail"),
      text: l(
        "Trabalhei cerca de oito anos com atendimento ao público, primeiro no Empório Rio das Ostras e depois no Supermercado Fluminense. Foi onde aprendi a ouvir o cliente e a explicar soluções com clareza.",
        "I spent about eight years serving customers, first at Empório Rio das Ostras and later at Supermercado Fluminense. This is where I learned to listen to customers and explain solutions clearly.",
      ),
      tags: [
        l("Atendimento presencial", "In-person service"),
        l("Comunicação", "Communication"),
      ],
    },
    {
      icon: Headphones,
      company: "CloudWalk",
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
      company: "CloudWalk",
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
      l("Cadastro de pessoas físicas (CPF)", "Individual onboarding (CPF)"),
      l(
        "Fui o único desenvolvedor mobile no novo fluxo de cadastro por CPF. Trabalhei com desenvolvedores de backend, um designer e um profissional de QA. Nos testes comparativos, o cadastro ficou mais rápido e mais pessoas concluíram o processo.",
        "I was the sole mobile developer on the new individual signup flow. I worked with backend developers, a designer and a QA specialist. In comparative tests, users signed up faster and completion rates increased.",
      ),
      "https://www.instagram.com/infinitepay/",
    ],
    [
      "InfinitePay",
      l("Cadastro de empresas (CNPJ)", "Business onboarding (CNPJ)"),
      l(
        "Dividi o desenvolvimento mobile do novo fluxo de cadastro por CNPJ com outro desenvolvedor. Trabalhamos com o restante da equipe de onboarding para implementar a jornada de abertura de conta de empresas no aplicativo.",
        "Another mobile developer and I built the new business signup flow together. We worked with the rest of the onboarding team to bring business account registration into the app.",
      ),
      "https://www.instagram.com/infinitepay/",
    ],
    [
      "JIM.com",
      l("Criação e lançamento do app", "Building and launching the app"),
      l(
        "Participei da criação e do lançamento do aplicativo JIM.com. Com Flutter e Dart, desenvolvi funcionalidades para consultar, verificar e atualizar dados cadastrais.",
        "I contributed to the development and launch of the JIM.com app. I used Flutter and Dart to build features for viewing, verifying and updating account details.",
      ),
      "https://www.instagram.com/chatwithjim/",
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
          <h2>{l("Trajetória profissional", "Professional experience")}</h2>
          <div className="timeline" ref={timeline}>
            <div className="rail" aria-hidden="true">
              <motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} />
              {!reduced && (
                <motion.span className="beam" style={{ y: beamY }} />
              )}
            </div>
            {roles.map(({ icon: Icon, name, company, date, text, tags }, i) => (
              <motion.article
                key={date}
                initial={reduced ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.09 }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="milestone">
                  <strong>{company}</strong>
                  <span>{date}</span>
                </div>
                <motion.div
                  className="card"
                  whileHover={reduced ? {} : { y: -4 }}
                  variants={{
                    hidden: { x: i % 2 ? "125%" : "-125%", opacity: 0 },
                    visible: {
                      x: 0,
                      opacity: 1,
                      transition: {
                        duration: reduced ? 0 : 1.2,
                        ease: [0.25, 0.65, 0.28, 1],
                      },
                    },
                  }}
                >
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
            ))}
          </div>
        </section>
        <section id="projetos">
          <h2>{l("Destaques", "Highlights")}</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {projects.map(([name, topic, text, url], i) => (
              <motion.article
                key={topic}
                initial={false}
                whileHover={reduced ? {} : { y: -4 }}
                className="card project"
              >
                <Surface card />
                <div className="flex items-center justify-between">
                  <strong>{name}</strong>
                  {i === 2 ? (
                    <Smartphone />
                  ) : i === 1 ? (
                    <Building2 />
                  ) : (
                    <ShieldCheck />
                  )}
                </div>
                <h3>{topic}</h3>
                <p>{text}</p>
                <a href={url}>
                  {l("Ver no Instagram", "View on Instagram")} <ArrowUpRight />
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
