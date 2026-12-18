import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "../.ssr/App.js";
const base = "https://jonathanpestana.github.io/";
const template = await readFile("dist/index.html", "utf8");
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jonathan Pestana",
  url: base,
  jobTitle: "Flutter Developer & Support Engineer",
  sameAs: [
    "https://github.com/jonathanpestana",
    "https://www.linkedin.com/in/jonathanpestana/",
  ],
  knowsAbout: ["Flutter", "Dart", "Android", "iOS", "Technical support"],
  homeLocation: { "@type": "City", name: "Miracema, RJ, Brazil" },
  alumniOf: ["Trybe", "UNOPAR"].map((name) => ({
    "@type": "EducationalOrganization",
    name,
  })),
};
for (const path of ["", "en/"]) {
  const en = !!path;
  const title =
    "Jonathan Pestana | " +
    (en
      ? "Flutter Developer &amp; Support Engineer"
      : "Desenvolvedor Flutter, Dart e Suporte Técnico");
  const description = en
    ? "Flutter and Dart developer with experience at CloudWalk on InfinitePay and JIM.com. Android, iOS, technical support and incident investigation."
    : "Desenvolvedor Flutter e Dart com experiência na CloudWalk, InfinitePay e JIM.com. Desenvolvimento Android e iOS, suporte técnico e investigação de incidentes.";
  const head = `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${base + path}">
<link rel="alternate" hreflang="pt-BR" href="${base}">
<link rel="alternate" hreflang="en" href="${base}en/">
<link rel="alternate" hreflang="x-default" href="${base}">
<meta property="og:title" content="${title}">
<meta property="og:type" content="website">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${base + path}">
<meta property="og:image" content="${base}social.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(person)}</script>`;
  const markup = renderToString(createElement(App, { en }));
  const html = template
    .replace('lang="pt-BR"', en ? 'lang="en"' : 'lang="pt-BR"')
    .replace("<title>Jonathan Pestana</title>", head)
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + markup + "</div>",
    );
  if (!html.includes("<h1>Jonathan Pestana</h1>"))
    throw Error("Missing static content");
  await mkdir("dist/" + path, { recursive: true });
  await writeFile("dist/" + path + "index.html", html);
}
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "sitemap.xml\n",
);
await writeFile(
  "dist/sitemap.xml",
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}</loc></url><url><loc>${base}en/</loc></url></urlset>`,
);
