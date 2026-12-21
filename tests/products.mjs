import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const root = process.env.URL || "http://127.0.0.1:4173/";
for (const [lang, flat] of [
  ["", false],
  ["en/", true],
]) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    args: [flat ? "--disable-webgl" : "--enable-gpu"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1254, height: 913 },
      reducedMotion: flat ? "reduce" : "no-preference",
    });
    const errors = [];
    p.setDefaultTimeout(12500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const base = root + lang;
    await p.goto(base + "#projetos");
    if (!flat) await p.waitForSelector("#flat[hidden]", { state: "attached" });
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const go = async (sel) => p.locator(sel).click();
    async function check(product) {
      const hash = product === "jim" ? "#jim" : "#cloudwalk";
      await p.waitForURL(base + hash);
      await p.waitForFunction(
        ([hash, product]) => {
          const layer = document.querySelector(
            '.product-story[data-product="' + product + '"]',
          );
          return (
            Math.abs(document.querySelector(hash).getBoundingClientRect().top) <
              2 &&
            !document.querySelector("#products").inert &&
            document.querySelector("#products").style.opacity === "1" &&
            !layer.inert &&
            layer.style.opacity === "1"
          );
        },
        [hash, product],
      );
      assert.equal(
        await p.locator(".product-switch [aria-current]").getAttribute("href"),
        hash,
      );
      assert.equal(
        await p
          .locator(".product-story:not([inert]) .primary")
          .getAttribute("href"),
        "/" + lang + "work/" + product + "/",
      );
      if (flat)
        await p.waitForFunction((product) => {
          const img = document.getElementById("flat-art");
          return img.complete && img.naturalWidth && img.src.includes(product);
        }, product);
      assert.equal(await p.locator("#hit").isVisible(), false);
      const failures = await p.evaluate(async () => {
        const rect = (q) => document.querySelector(q).getBoundingClientRect();
        const title = rect(".product-label h2:not([inert])");
        const story = rect(".product-story:not([inert])");
        const toggle = rect(".product-switch");
        const mobile = toggle.top > title.bottom + innerHeight * 0.25;
        const issues = [];
        if (
          document.documentElement.scrollWidth > innerWidth ||
          title.top < rect("#mast").bottom - 1 ||
          story.bottom > rect(".ruler").top + 1
        )
          issues.push("overflow");
        if (mobile && story.top < toggle.bottom) issues.push("switch overlap");
        const report = await axe.run(document, {
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        });
        return [...issues, ...report.violations.map((v) => v.id)];
      });
      assert.deepEqual(failures, [], JSON.stringify([hash, p.viewportSize()]));
    }
    await go("#continue");
    await check("infinitepay");
    await go('.product-switch a[href="#jim"]');
    await check("jim");
    for (const [width, height] of [
      [390, 844],
      [320, 568],
      [844, 390],
      [1440, 900],
    ]) {
      await p.setViewportSize({ width, height });
      await check("jim");
    }
    await go('.product-switch a[href="#cloudwalk"]');
    await check("infinitepay");
    await go("#continue");
    await check("jim");
    await go("#continue");
    await p.waitForURL(base + "#laboratorio");
    await p.goto(base + "#jim");
    await check("jim");
    await go(".product-story:not([inert]) .primary");
    await p.waitForURL(base + "work/jim/");
    await go(".return");
    await p.waitForURL(base + "#jim");
    assert.deepEqual(errors, []);
    console.log("PASS", lang || "pt-BR", flat ? "static" : "3D");
  } finally {
    await browser.close();
  }
}
