import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { stories } from "./stories.mjs";
import { svg, cover, drawings } from "./covers.mjs";
const domain = "https://jonathanpestana.github.io";
const home = readFileSync("pages/home.html", "utf8");
function save(file, data) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}
const paths = [];
for (const key of Object.keys(drawings))
  save("public/covers/" + key + ".svg", svg(key));
for (const en of [false, true]) {
  const base = en ? "/en/" : "/";
  const lang = en ? "en" : "pt-BR";
  const pick = (pair) => (Array.isArray(pair) ? pair[Number(en)] : pair);
  const tr = (pt, eng) => (en ? eng : pt);
  function language(path = "") {
    return `<a class="language" href="${en ? "/" : "/en/"}${path}" hreflang="${en ? "pt-BR" : "en"}" lang="${en ? "pt-BR" : "en"}" aria-label="${en ? "PT · Ler em português" : "EN · Read in English"}">${en ? "PT" : "EN"}</a>`;
  }
  function metadata(path, title, description, key = "") {
    const url = domain + base + path;
    paths.push(url);
    return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
 <title>${title}</title>
 <meta name="description" content="${description}">
 <meta name="color-scheme" content="only light">
 <meta name="theme-color" content="#eee8e1">
 <link rel="canonical" href="${url}">
 <link rel="alternate" hreflang="pt-BR" href="${domain}/${path}">
 <link rel="alternate" hreflang="en" href="${domain}/en/${path}">
 <link rel="alternate" hreflang="x-default" href="${domain}/${path}">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:type" content="${path ? "article" : "website"}">
 <meta property="og:locale" content="${en ? "en_US" : "pt_BR"}">
 <meta property="og:url" content="${url}">
 <meta property="og:image" content="${domain}/share${key ? "-" + key : ""}${en ? "-en" : ""}.jpg">
 <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
 <meta property="og:image:alt" content="${title}">
 <meta name="twitter:card" content="summary_large_image">
 <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Jonathan Pestana", url: domain + base, jobTitle: "Software Engineer", sameAs: ["https://github.com/jonathanpestana", "https://www.linkedin.com/in/jonathanpestana/"] })}</script>`;
  }
  const html = home
    .replace(/\{\{([^|]*?)\|([^}]*?)\}\}/gs, (_, pt, eng) => tr(pt, eng))
    .replaceAll("@base", base)
    .replace("@language", language())
    .replace(/@art-([a-z]+)/g, (_, key) => cover(key))
    .replace(
      "@metadata",
      metadata(
        "",
        "Jonathan Pestana — Software Engineer · JP OS",
        tr(
          "Desenvolvi em Flutter na CloudWalk para a InfinitePay e o Jim. Conheça minha trajetória e experimente meus apps e jogos no JP OS.",
          "I built Flutter features at CloudWalk for InfinitePay and Jim. Explore my work and try my own apps and games in JP OS.",
        ),
      ),
    )
    .replaceAll(
      "Jonathan-Pestana-Flutter.pdf",
      en ? "Jonathan-Pestana-Flutter-EN.pdf" : "Jonathan-Pestana-Flutter.pdf",
    )
    .replaceAll(
      "Jonathan-Pestana-Suporte.pdf",
      en ? "Jonathan-Pestana-Support-EN.pdf" : "Jonathan-Pestana-Suporte.pdf",
    );
  save(base.slice(1) + "index.html", html);
  for (const [i, story] of stories.entries()) {
    const { id, name, org, tag, title, intro, sections, demo } = story;
    const path = "work/" + id + "/";
    const next = stories[(i + 1) % stories.length];
    const origin = demo
      ? id === "jp-os"
        ? "inicio"
        : "laboratorio"
      : id === "jim"
        ? "jim"
        : "cloudwalk";
    const desc = pick(intro);
    const action = demo
      ? `<a class="primary" href="${base}?app=${demo}#${origin}">${id === "jp-os" ? tr("Abrir JP OS", "Open JP OS") : tr("Experimentar prévia", "Try the demo")} ↗</a>`
      : `<a class="under" href="${base}#trajetoria">${tr("Ver trajetória", "View career")} ↗</a>`;
    const details = sections
      .map(
        ([pt, enTitle, p, e]) =>
          `<section><h2>${tr(pt, enTitle)}</h2><p>${tr(p, e)}</p></section>`,
      )
      .join("");
    const source =
      id === "jp-os"
        ? '<a class="under" href="https://github.com/jonathanpestana/jonathanpestana.github.io">GitHub ↗</a>'
        : "";
    save(
      base.slice(1) + path + "index.html",
      `<!doctype html><html lang="${lang}"><head>
 ${metadata(path, name + " · " + pick(title) + " — Jonathan Pestana", desc, id)}
 <link rel="icon" href="/jp.svg"><link rel="stylesheet" href="/src/main.css"><link rel="stylesheet" href="/src/editorial.css"></head>
 <body class="case">
 <header><a class="brand" href="${base}"><img src="/jp.svg" alt="Jonathan Pestana"></a>
 <a class="return" href="${base}#${origin}">← ${tr("Portfólio", "Portfolio")}</a><i></i>
 <a href="${base}#contato">${tr("Contato", "Contact")} ↗</a>${language(path)}</header>
 <main><div class="case-head"><div><small>${org} · ${demo ? (id === "jp-os" ? "Web" : tr("Em desenvolvimento", "In development")) : tr("Em produção", "Shipped")}</small>
 <h1>${name}<em>.</em></h1><p>${pick(title)}</p><div class="case-links">${action}${source}</div></div>
 <div class="cover">${cover(id)}</div></div>
 <div class="case-body"><aside><small>${pick(tag)}</small><p>${desc}</p></aside><div>${details}</div></div></main>
 <footer><a href="${base}#${origin}">← ${tr("Portfólio", "Portfolio")}</a><a href="${base}work/${next.id}/">${next.name} →</a></footer></body></html>`,
    );
  }
}
save(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((url) => "<url><loc>" + url + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
