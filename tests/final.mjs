import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  const p = await b.newPage({ viewport: { width: 1586, height: 992 } });
  const root = process.env.URL || "http://127.0.0.1:4173/";
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (let path of ["#onda", "#projetos", "#onda", "#inicio"]) {
    await p.goto(root + path);
    await p.waitForSelector("#flat[hidden]", { state: "attached" });
    await p.waitForTimeout(1660);
    const name =
      path === "#onda" ? "#draft" : path === "#projetos" ? "#eleva" : "#hero";
    assert.equal(await p.locator(name).evaluate((el) => el.style.opacity), "1");
    if (name === "#draft" && process.env.SHOT)
      await p.screenshot({ path: process.env.SHOT });
    if (path === "#onda" || path === "#projetos") {
      for (const [width, height] of [
        [1244, 966],
        [1244, 917],
        [390, 844],
        [1586, 992],
      ]) {
        await p.setViewportSize({ width, height });
        await p.waitForFunction(
          (hash) =>
            Math.abs(document.querySelector(hash).getBoundingClientRect().top) <
            2,
          path,
          { timeout: 2400 },
        );
      }
    }
    console.log("PASS", path);
  }
  await p.mouse.move(1150, 350);
  await p.waitForTimeout(520);
  await p.mouse.click(1150, 350);
  await p.waitForSelector("#os[open]");
  await p.keyboard.press("Escape");
  await p.waitForSelector("#os", { state: "hidden" });
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
