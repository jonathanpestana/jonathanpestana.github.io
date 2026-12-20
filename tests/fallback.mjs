import { mkdirSync } from "node:fs";
mkdirSync(".local", { recursive: true });
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--disable-webgl"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1586, height: 992 },
    deviceScaleFactor: +(process.env.DPR || 0.64),
  });
  p.on("pageerror", console.log);
  p.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 450));
  });
  await p.goto(process.env.URL || "http://127.0.0.1:4173/");
  await p.waitForTimeout(900);
  console.log("3D", await p.locator("#flat").isHidden());
  for (let [width, height] of process.env.WIDTH
    ? [[+process.env.WIDTH, +process.env.HEIGHT]]
    : [
        [1586, 992],
        [390, 844],
      ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(200);
    for (let t of process.argv.length > 2
      ? process.argv.slice(2).map(Number)
      : [0, 0.5, 1]) {
      await p.evaluate(
        (t) =>
          scrollTo({
            top:
              t *
              (document.querySelector("#inicio").offsetHeight -
                document.querySelector(".stage").clientHeight),
            behavior: "instant",
          }),
        t,
      );
      await p.waitForTimeout(440);
      await p.screenshot({
        path: ".local/flat" + width + "-" + t + ".jpg",
        quality: 93,
      });
    }
  }
} finally {
  await browser.close();
}
