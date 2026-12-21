import { base, english, local } from "./locale";
import { surface, wallpaper } from "./graphics";

const os = document.querySelector<HTMLDialogElement>("#os")!,
  ui = document.getElementById("ui")!;
const mail = "jonpestana.dev@gmail.com";
const names = {
  home: "JP OS",
  eleva: "Eleva Finance",
  node: "NODE//ZERO",
  orbit: "ORBIT",
  chat: local("Mensagens", "Messages"),
  contact: local("Contato", "Contact"),
  about: local("Sobre o JP OS", "About JP OS"),
  settings: local("Ajustes", "Settings"),
};
type App = keyof typeof names;
const paths = {
  eleva: "M5 18v-4m7 4V9m7 9V4",
  node: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7 5l9 5",
  orbit: "M20 12a8 8 0 11-16 0 8 8 0 0116 0M20 7c6-1 3 4-6 8S-2 20 3 14",
  chat: "M5 4h14a3 3 0 013 3v8a3 3 0 01-3 3H9l-6 4V7a3 3 0 012-3M8 10h9m-9 4h6",
  settings:
    "M3 6h5m4 0h9M3 12h10m4 0h4M3 18h2m4 0h12M12 6a2 2 0 11-4 0 2 2 0 014 0M17 12a2 2 0 11-4 0 2 2 0 014 0M9 18a2 2 0 11-4 0 2 2 0 014 0",
  contact: "M8 8a4 4 0 108 0 4 4 0 10-8 0M4 21v-1a8 6 0 0116 0v1",
  house: "M3 11l9-8 9 8v10H3z",
  food: "M3 3v6q4 5 8 0V3M7 3v18M20 3q-7 2-5 11h5zM20 14v7",
  bus: "M5 19V21M19 19V21M4 19h16V5q-8-4-16 0zM4 13h16M8 16h.1M16 16h.1",
  arrow: "M6 5l7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  check: "M4 12l5 5L20 6",
};
const icon = (key: keyof typeof paths) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" stroke-width="' +
  (key === "eleva" ? 4 : 1.6) +
  '" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[key] +
  '"/></svg>';
const apps: App[] = ["eleva", "node", "orbit", "chat", "contact", "settings"];
let opened: App = "home",
  returnTo: HTMLElement | null = null;
let page = 0;
const months = english
  ? "Jan Feb Mar Apr May Jun Jul Aug Sep Oct".split(" ")
  : ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out"];
const full = english
  ? "January February March April May June July August September October".split(
      " ",
    )
  : [
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
    ];
const rows = [
  [400, 189, 91],
  [420, 230, 139],
  [470, 265, 114],
  [555, 229, 205],
  [560, 310, 237],
  [490, 256, 160],
  [540, 268, 172],
  [682, 310, 248],
  [620, 235, 180],
  [500, 215, 143],
];
const sum = (r: number[]) => r.reduce((a, b) => a + b);
let month = 7;
const categories = [
  local("Moradia", "Housing"),
  local("Alimentação", "Food"),
  local("Transporte", "Transport"),
];
const services = [
  [local("Aluguel", "Rent"), local("Energia", "Electricity"), "Internet"],
  [
    local("Mercado", "Groceries"),
    local("Restaurante", "Restaurants"),
    local("Padaria", "Bakery"),
  ],
  [
    local("Transporte público", "Public transit"),
    local("Carro por aplicativo", "Ride-hailing"),
    local("Bicicleta", "Bike"),
  ],
];
const money = (x: number) => "R$ " + x.toLocaleString("pt-BR");
function finance() {
  const current = rows[month],
    total = sum(current),
    category = page - 1;
  const nav =
    '<div class="month"><button data-step="-1" aria-label="' +
    local("Mês anterior", "Previous month") +
    '" ' +
    (!month ? "disabled" : "") +
    ">‹</button><b>" +
    full[month] +
    '</b><button aria-label="' +
    local("Próximo mês", "Next month") +
    '" data-step="1" ' +
    (month === rows.length - 1 ? "disabled" : "") +
    ">›</button></div>";
  if (!page)
    return (
      nav +
      '<div class="total"><span>' +
      local("Gastos do mês", "Monthly spending") +
      "</span><strong>" +
      money(total) +
      ',00</strong></div><div class="bars">' +
      rows
        .map(
          (r, i) =>
            '<button data-month="' +
            i +
            '" aria-label="' +
            months[i] +
            ", " +
            full[i] +
            ", " +
            money(sum(r)) +
            '" aria-pressed="' +
            (i === month) +
            '"><i style="height:' +
            Math.round((82 * sum(r)) / 1240) +
            '%"></i>' +
            months[i] +
            "</button>",
        )
        .join("") +
      '</div><div class="list">' +
      categories
        .map(
          (n, i) =>
            '<button data-detail="' +
            i +
            '">' +
            icon((["house", "food", "bus"] as const)[i]) +
            "<span>" +
            n +
            "</span>" +
            money(current[i]) +
            icon("arrow") +
            "</button>",
        )
        .join("") +
      '</div><p class="fine">' +
      local("Prévia com dados fictícios", "Preview with sample data") +
      "</p>"
    );
  const value = current[category],
    a = Math.floor(value * 0.64),
    b = Math.floor(value * 0.25),
    proportion = Math.round((100 * value) / total);
  return (
    '<button class="back" data-summary>' +
    local("‹ Resumo mensal", "‹ Monthly overview") +
    "</button>" +
    nav +
    '<div class="total"><span>' +
    categories[category] +
    "</span><strong>" +
    money(value) +
    ',00</strong></div><div class="share"><i style="width:' +
    proportion +
    '%"></i></div>' +
    proportion +
    "" +
    local("% dos gastos do mês", "% of monthly spending") +
    '<div class="list">' +
    services[category]
      .map(
        (n, i) =>
          "<div><span>" +
          n +
          "</span>" +
          money([a, b, value - a - b][i]) +
          "</div>",
      )
      .join("") +
    '</div><p class="fine">' +
    local("Prévia com dados fictícios", "Preview with sample data") +
    "</p>"
  );
}
let balance = 0,
  rigs = 1,
  last = performance.now();
function mine() {
  const now = performance.now();
  balance += Math.max(0, now - last) * 0.0005 * rigs;
  last = now;
}
function refreshGame() {
  if (!os.open || opened !== "node") return;
  mine();
  document.querySelector("#coins")!.textContent = balance
    .toFixed(1)
    .replace(".", ",");
  const b = ui.querySelector<HTMLButtonElement>("[data-upgrade]")!;
  b.disabled = balance < rigs * 5 || rigs >= 5;
}
function game() {
  return (
    '<div class="nodehead"><small>NODE / s　+' +
    (rigs * 0.5).toFixed(1).replace(".", ",") +
    '</small><div id="coins">' +
    balance.toFixed(1) +
    '</div>NODE</div><div class="servers">' +
    [0, 1, 2, 3, 4]
      .map((n) => '<i class="' + (n < rigs ? "on" : "") + '"></i>')
      .join("") +
    "</div><p>" +
    (rigs < 5
      ? local(
          "Toque para minerar e adicione máquinas para acelerar a produção.",
          "Tap to mine and add machines to increase production.",
        )
      : local(
          "Rack completo! As cinco máquinas estão produzindo.",
          "Rack full! All five machines are running.",
        )) +
    '</p><button class="action" data-mine>' +
    local("Minerar +1", "Mine +1") +
    '</button><button class="second" data-upgrade>' +
    (rigs < 5
      ? local("Nova máquina · ", "New machine · ") + rigs * 5 + " NODE"
      : local("Capacidade máxima", "At capacity")) +
    '</button><p class="fine">' +
    local(
      "Demonstração do jogo · Créditos fictícios",
      "Game demo · Fictional credits",
    ) +
    "</p>"
  );
}
const habits = [
  local("Ir à academia", "Go to the gym"),
  local("Passear com o cachorro", "Walk the dog"),
  local("Lavar a louça", "Do the dishes"),
  local("Ler por 20 minutos", "Read for 20 minutes"),
];
let tasks = new Set<number>();
function orbit() {
  const complete = tasks.size * 25;
  return (
    "<h4>" +
    local("Meu dia", "My day") +
    '</h4><div class="circle" style="--angle:' +
    complete +
    '%"><b>' +
    complete +
    '%</b></div><p class="fine">' +
    (complete === 100
      ? local("Tudo pronto por hoje!", "All done for today!")
      : tasks.size +
        local(" de 4 hábitos concluídos", " of 4 habits completed")) +
    '</p><div class="list">' +
    habits
      .map(
        (n, i) =>
          '<button data-task="' +
          i +
          '" aria-pressed="' +
          tasks.has(i) +
          '"><i>' +
          (tasks.has(i) ? icon("check") : "") +
          "</i>" +
          n +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
const faq = [
  [
    local(
      "Como você chegou à engenharia?",
      "How did you get into engineering?",
    ),
    local(
      "No suporte da InfinitePay, eu investigava falhas no app. Em 2024, passei por uma seleção interna na CloudWalk e comecei a desenvolver para Android e iOS.",
      "I investigated app issues at InfinitePay support. In 2024, an internal selection process at CloudWalk brought me to Android and iOS development.",
    ),
  ],
  [
    local("O que você desenvolveu?", "What have you shipped?"),
    local(
      "Fui o único desenvolvedor mobile do novo cadastro por CPF da InfinitePay. Também desenvolvi o cadastro por CNPJ com a equipe e participei do lançamento do Jim nos EUA.",
      "I was the sole mobile developer on InfinitePay’s new individual sign-up flow. I also worked on business sign-up and helped launch Jim in the US.",
    ),
  ],
  [
    local("Quais tecnologias você usa?", "Which technologies do you use?"),
    local(
      "Trabalhei com Flutter, Dart, BLoC, APIs e testes em aplicativos móveis. Este portfólio usa TypeScript, Three.js e WebGL.",
      "My mobile work includes Flutter, Dart, BLoC, APIs and testing. This portfolio uses TypeScript, Three.js and WebGL.",
    ),
  ],
  [
    local("Que oportunidade você busca?", "What roles interest you?"),
    local(
      "Busco vagas de engenharia de software, com foco em Flutter. Posso trabalhar remotamente ou na região de Miracema, RJ.",
      "I’m looking for software engineering roles focused on Flutter, remotely or near Miracema, Brazil.",
    ),
  ],
  [
    local("O que é a Idle Mode Labs?", "What is Idle Mode Labs?"),
    local(
      "É meu estúdio independente. Estou desenvolvendo o Eleva Finance, o NODE//ZERO e o ORBIT. Abra os ícones no JP OS para testar as prévias.",
      "It’s my independent studio. I’m developing Eleva Finance, NODE//ZERO and ORBIT. Open their icons in JP OS to try the demos.",
    ),
  ],
  [
    local("Como funciona a onda?", "How does the wave work?"),
    local(
      "A rolagem move a câmera e controla as linhas de luz desenhadas em tempo real. O desenho técnico e a tela do Eleva usam a mesma posição do aparelho.",
      "Scrolling controls the camera and the light filaments drawn in real time. The blueprint and Eleva screen share the same phone position.",
    ),
  ],
];
let question = -1;
function messages() {
  const history =
    question < 0
      ? ""
      : '<p class="question">' +
        faq[question][0] +
        '</p><p class="answer">' +
        faq[question][1] +
        "</p>";
  return (
    '<p class="fine">' +
    local("Perguntas e respostas", "Questions and answers") +
    " · Jonathan Pestana</p>" +
    (history ||
      '<p class="answer">' +
        local(
          "Oi! O que você gostaria de saber sobre meu trabalho?",
          "Hi! What would you like to know about my work?",
        ) +
        "</p>") +
    faq
      .map(([q], i) =>
        i === question ? "" : '<button data-faq="' + i + '">' + q + "</button>",
      )
      .join("") +
    '<button data-open="contact">' +
    local("Abrir contato", "Open contact") +
    " ↗</button>"
  );
}
function contact() {
  return (
    "<h4>Jonathan<br>Pestana.</h4><p>Software Engineer<br>" +
    local("Miracema, RJ · Brasil", "Miracema, RJ · Brazil") +
    '</p><div class="list"><a href="mailto:' +
    mail +
    '"><span>E-mail</span>' +
    icon("up") +
    '</a><a href="https://www.linkedin.com/in/jonathanpestana/" target="_blank" rel="noopener"><span>LinkedIn</span>' +
    icon("up") +
    '</a><a href="https://github.com/jonathanpestana" target="_blank" rel="noopener"><span>GitHub</span>' +
    icon("up") +
    '</a><a download href="' +
    local("/Jonathan-Pestana-Flutter.pdf", "/Jonathan-Pestana-Flutter-EN.pdf") +
    '"><span>' +
    local("Currículo Flutter", "Mobile résumé") +
    '</span>↓</a></div><button data-copy class="action">' +
    local("Copiar e-mail", "Copy email") +
    "</button>"
  );
}
const finishes = [
  local("Laranja", "Orange"),
  local("Azul", "Blue"),
  local("Violeta", "Violet"),
  local("Verde", "Green"),
];
let accent = 0;
function theme(i: number) {
  accent = i;
  const root = document.documentElement.style;
  root.setProperty("--accent-angle", [0, 202, 259, 115][i] + "deg");
  root.setProperty("--orange", ["#f24000", "#175ad3", "#763acf", "#007450"][i]);
  root.setProperty(
    "--accent-text",
    ["#bc3300", "#164fc1", "#7435bc", "#00693c"][i],
  );
  try {
    localStorage.setItem("jp-accent-v1", String(i));
  } catch {}
}
try {
  const last = Number(localStorage.getItem("jp-accent-v1"));
  if (finishes[last]) theme(last);
} catch {}
function settings() {
  return (
    "<h4>" +
    local("Aparência", "Appearance") +
    "</h4><p>" +
    local(
      "A cor de destaque muda no JP OS e no portfólio.",
      "Change the accent color in JP OS and the portfolio.",
    ) +
    '</p><div class="list">' +
    finishes
      .map(
        (n, i) =>
          '<button data-color="' +
          i +
          '" aria-pressed="' +
          (i === accent) +
          '"><i style="background:' +
          ["#ff5200", "#347aff", "#a567ff", "#39b782"][i] +
          '"></i><span>' +
          n +
          "</span>" +
          (i === accent ? icon("check") : "") +
          "</button>",
      )
      .join("") +
    '</div><button class="second" data-color="0">' +
    local("Restaurar cor original", "Reset accent color") +
    '</button><p class="fine">JP OS　/　01</p>'
  );
}
let paper = "";
function home() {
  if (!paper) {
    const c = surface(703, 1473);
    wallpaper(c, false);
    paper = c.canvas.toDataURL("image/webp", 0.95);
  }
  ui.style.setProperty("--wall", "url(" + paper + ")");
  return (
    '<div class="launcher"><div class="welcome">Jonathan<br>Pestana<span>.</span></div><div class="appgrid">' +
    apps
      .map(
        (app, i) =>
          '<button data-open="' +
          app +
          '"><span>' +
          icon(
            (
              ["eleva", "node", "orbit", "chat", "contact", "settings"] as const
            )[i],
          ) +
          "</span>" +
          names[app] +
          "</button>",
      )
      .join("") +
    '</div><div class="dock"><img src="/jp.svg" alt="JP"><button data-open="about">' +
    names.about +
    " " +
    icon("up") +
    "</button></div></div>"
  );
}
function about() {
  return `<div class="about"><p>${local("Este portfólio é um telefone interativo. Cada ícone abre uma prévia ou uma forma de conhecer meu trabalho.", "This portfolio is an interactive phone. Each icon opens a demo or a way to learn about my work.")}</p>
<b>01 / Blender</b>${local("O modelo JP01 contém a estrutura, o vidro e os botões do aparelho.", "The JP01 model includes the frame, glass and buttons.")}
<b>02 / Three.js + WebGL</b>${local("A rolagem controla a câmera e a onda de luz. Sem 3D, o site usa três imagens.", "Scrolling controls the camera and light wave. Three images replace the 3D scene when needed.")}
<b>03 / TypeScript</b>${local("As demonstrações funcionam no navegador, com dados de exemplo.", "Demos run in the browser with sample data.")}
<a href="${base}work/jp-os/">${local("Conhecer o projeto", "Read project notes")} ↗</a>
<a href="https://github.com/jonathanpestana/jonathanpestana.github.io" target="_blank" rel="noopener">GitHub ↗</a></div>`;
}
const cases: Partial<Record<App, string>> = {
  eleva: "eleva-finance",
  node: "node-zero",
  orbit: "orbit",
};
function openApp(app: App, focus?: string) {
  if (opened !== app) {
    page = 0;
    question = -1;
    last = performance.now();
  }
  opened = app;
  const title =
    app === "home"
      ? ""
      : '<div class="app-title"><button data-open="home" aria-label="' +
        local("Tela inicial", "Home") +
        '">‹</button><h3>' +
        (app === "eleva" ? icon("eleva") : "") +
        names[app] +
        "</h3></div>";
  homeBar?.setAttribute(
    "aria-label",
    app === "home"
      ? local("Sair do JP OS", "Exit JP OS")
      : local("Voltar à tela inicial do JP OS", "Back to JP OS home"),
  );
  ui.dataset.app = app;
  ui.innerHTML =
    title +
    '<div class="pane">' +
    {
      home,
      eleva: finance,
      node: game,
      orbit,
      chat: messages,
      contact,
      settings,
      about,
    }[app]() +
    (cases[app]
      ? `<a class="case-link" href="${base}work/${cases[app]}/">${local("Sobre o projeto", "Project notes")} ↗</a>`
      : "") +
    "</div>";
  if (!os.open) {
    returnTo = document.activeElement as HTMLElement;
    const device = document.getElementById("hit")!;
    const from = device.getBoundingClientRect();
    os.showModal();
    if (
      !matchMedia("(prefers-reduced-motion:reduce)").matches &&
      from.height > 0 &&
      from.top > 0 &&
      from.top < innerHeight * 0.5 &&
      returnTo?.closest(".stage")
    ) {
      const frame = os.querySelector<HTMLElement>(".os-frame")!;
      const scale = Math.min(1, (from.height / frame.offsetHeight) * 1.04);
      const tx = from.x + from.width / 2 - innerWidth / 2,
        ty = from.y + from.height / 2 - innerHeight / 2;
      frame.animate(
        [
          {
            transform:
              "translate(" +
              tx +
              "px," +
              ty +
              "px) scale(" +
              scale +
              ") rotate(" +
              (app === "home" ? 11 : 0) +
              "deg)",
            opacity: 0.24,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 470, easing: "cubic-bezier(.19,.72,.12,1)" },
      );
    }
  }
  if (app === "node") refreshGame();
  const target = focus ? ui.querySelector<HTMLButtonElement>(focus) : null;
  if (target && !target.disabled) target.focus({ preventScroll: true });
  else ui.querySelector("button")?.focus({ preventScroll: true });
  const pane = ui.querySelector(".pane")!;
  if (
    target &&
    target.getBoundingClientRect().bottom > pane.getBoundingClientRect().bottom
  )
    pane.scrollTop +=
      target.getBoundingClientRect().bottom -
      pane.getBoundingClientRect().bottom +
      10;
}
os.addEventListener("close", () => {
  returnTo?.focus({ preventScroll: true });
  returnTo = null;
});
document.getElementById("exit")!.onclick = () => os.close();
const homeBar = document.getElementById("home-bar")!;
homeBar.onclick = () => (opened === "home" ? os.close() : openApp("home"));
let touchStart: number | undefined;
homeBar.onpointerdown = (e) => {
  touchStart = e.clientY;
  homeBar.setPointerCapture(e.pointerId);
};
homeBar.onpointerup = (e) => {
  if (touchStart !== undefined && touchStart - e.clientY > 28) {
    e.preventDefault();
    homeBar.addEventListener(
      "click",
      (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
      },
      { once: true, capture: true, signal: AbortSignal.timeout(250) },
    );
    if (opened === "home") os.close();
    else openApp("home");
  }
  touchStart = undefined;
};
os.onclick = (e) => {
  if (e.target === os) os.close();
};
function clock() {
  document.getElementById("clock")!.textContent = new Date()
    .toTimeString()
    .slice(0, 5);
}
clock();
setInterval(() => {
  if (os.open) clock();
}, 5000);
setInterval(refreshGame, 220);
document.addEventListener("click", async (e) => {
  const button = (e.target as HTMLElement).closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.open) {
    clock();
    openApp(d.open as App);
    return;
  }
  if (d.copy !== undefined) {
    try {
      await navigator.clipboard.writeText(mail);
      button.textContent = local("E-mail copiado", "Email copied");
      button.setAttribute("aria-live", "polite");
      setTimeout(
        () => (button.textContent = local("Copiar e-mail", "Copy email")),
        1800,
      );
    } catch {
      button.textContent = mail;
    }
    return;
  }
  if (!os.open) return;
  if (d.month) {
    month = +d.month;
    openApp("eleva", '[data-month="' + month + '"]');
  }
  if (d.step) {
    month = Math.max(0, Math.min(rows.length - 1, month + Number(d.step)));
    openApp("eleva", '[data-step="' + d.step + '"]');
  }
  if (d.detail) {
    page = 1 + Number(d.detail);
    openApp("eleva", "[data-summary]");
  }
  if (d.summary !== undefined) {
    const i = page - 1;
    page = 0;
    openApp("eleva", '[data-detail="' + i + '"]');
  }
  if (d.task) {
    let i = +d.task;
    tasks.has(i) ? tasks.delete(i) : tasks.add(i);
    openApp("orbit", '[data-task="' + i + '"]');
  }
  if (d.mine !== undefined) {
    balance++;
    refreshGame();
  }
  if (d.upgrade !== undefined && rigs < 5 && balance >= rigs * 5) {
    mine();
    balance -= rigs * 5;
    rigs++;
    openApp("node", "[data-mine]");
  }
  if (d.faq) {
    question = +d.faq;
    openApp("chat", "[data-faq]");
  }
  if (d.color) {
    theme(+d.color);
    openApp("settings", '[data-color="' + d.color + '"]');
  }
});
// Isometric artwork for NODE//ZERO
document.getElementById("rack")!.innerHTML =
  Array.from({ length: 8 }, (_, i) => {
    const y = 148 - i * 15,
      ink = i === 4 ? "#ff5312" : "#141315",
      edge = i === 4 ? "#ffbf49" : "#b8afa3";
    return (
      '<g transform="translate(200 ' +
      y +
      ')"><path d="M-114 48L0 0L114 48V60L0 111L-114 60Z" stroke="' +
      edge +
      '" fill="' +
      ink +
      '"/><path d="M-114 48 0 99 114 48M0 99V111" stroke="' +
      edge +
      '" fill="none"/><path d="M-88 65l15 6M67 76l7-3" stroke="#ff6713" stroke-width="3"/></g>'
    );
  }).join("") +
  '<path d="M160 91L200 74 240 91 200 109Z" fill="none" stroke="#ff5711" stroke-width="3"/><path d="M178 91L200 82 222 91 200 101Z" fill="#ff5711"/>';

const initial = new URL(location.href);
const selected = initial.searchParams.get("app");
if (
  selected === "home" ||
  selected === "eleva" ||
  selected === "orbit" ||
  selected === "node"
) {
  initial.searchParams.delete("app");
  history.replaceState(null, "", initial);
  window.addEventListener("load", () => openApp(selected), { once: true });
}
