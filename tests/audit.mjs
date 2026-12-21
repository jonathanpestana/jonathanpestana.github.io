import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(process.env.URL || "http://127.0.0.1:4173/");
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  await p.waitForTimeout(800);
  for (let name of [
    "inicio",
    "projetos",
    "home",
    "eleva",
    "orbit",
    "node",
    "chat",
    "contact",
    "settings",
    "about",
  ]) {
    if (["inicio", "projetos"].includes(name))
      await p.evaluate(
        (name) =>
          document.getElementById(name).scrollIntoView({ behavior: "instant" }),
        name,
      );
    else
      await p.evaluate(
        (name) =>
          document.querySelector('button[data-open="' + name + '"]').click(),
        name,
      );
    await p.waitForTimeout(300);
    let v = await p.evaluate(async () => {
      let r = await axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      });
      return r.violations.map((v) => [
        v.id,
        v.nodes
          .slice(0, 8)
          .map(
            (n) => n.target.join(":") + " " + n.failureSummary.slice(28, 130),
          ),
      ]);
    });
    console.log(name, JSON.stringify(v));
    if (!["home", "inicio", "projetos"].includes(name))
      await p.click("#home-bar");
  }
} finally {
  await b.close();
}
