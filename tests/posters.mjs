// Create exact, static alternatives using the production renderer itself.
import { chromium } from "playwright-core";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  for (const lang of ["", "en/"]) {
    const p = await browser.newPage({ viewport: { width: 1586, height: 992 } });
    p.on("pageerror", (e) => console.log(e));
    await p.goto((process.env.URL || "http://127.0.0.1:5182/") + lang);
    await p.waitForSelector("#flat[hidden]", {
      state: "attached",
      timeout: 15000,
    });
    await p.waitForTimeout(350);
    if (!lang) await p.screenshot({ path: "public/preview.jpg", quality: 92 });
    await p.addStyleTag({
      content:
        "#hero,#draft,#eleva,.ruler,#scale,#mast{visibility:hidden!important}html,body{scrollbar-width:none}",
    });
    const capture = await p.context().newCDPSession(p);
    for (const [width, height, suffix] of [
      [1586, 992, ""],
      [910, 1728, "-m"],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(300);
      for (const [name, t] of [
        ["intro", 0],
        ["onda", 0.5],
        ["eleva", 1],
      ]) {
        if (lang && name === "intro") continue;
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
        await p.waitForTimeout(600);
        const shot = await capture.send("Page.captureScreenshot", {
          format: "webp",
          quality: 91,
        });
        await fs.writeFile(
          "public/" + name + (lang ? "-en" : "") + suffix + ".webp",
          Buffer.from(shot.data, "base64"),
        );
      }
    }
    await p.close();
  }
} finally {
  await browser.close();
}
