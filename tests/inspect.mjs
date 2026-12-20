import { mkdirSync } from "node:fs";
mkdirSync(".local", { recursive: true });
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 0.66,
  });
  p.on("pageerror", console.log);
  p.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 450));
  });
  await p.goto(process.env.URL || "http://127.0.0.1:4173/");
  await p.waitForTimeout(750);
  const snap = async (n) => {
    await p.waitForTimeout(800);
    await p.screenshot({ path: ".local/o" + n + ".jpg", quality: 91 });
  };
  await p.click("#hero [data-open]");
  await snap("home");
  for (const n of ["eleva", "node", "orbit", "settings", "chat", "contact"]) {
    await p.click(".appgrid [data-open=" + n + "]");
    await snap(n);
    await p.click("#home-bar");
  }
  await p.keyboard.press("Escape");
  for (const n of ["laboratorio", "trajetoria", "contato"]) {
    await p.evaluate(
      (id) =>
        document.getElementById(id).scrollIntoView({ behavior: "instant" }),
      n,
    );
    await snap(n);
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click(".social button");
  await snap("mob");
  await p.click('.appgrid [data-open="eleva"]');
  await snap("mobeleva");
} finally {
  await browser.close();
}
