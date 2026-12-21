import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { stories } from "../pages/stories.mjs";
const root = process.env.URL || "http://127.0.0.1:4173/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--disable-webgl"],
});
try {
  const errors = [];
  for (const lang of ["", "en/"]) {
    const en = !!lang;
    const p = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width: 390, height: 844 },
    });
    const base = root + lang;
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    p.setDefaultTimeout(5000);
    const click = (s) => p.locator(s).click();
    await p.goto(base);
    assert.equal(
      await p.locator("html").getAttribute("lang"),
      en ? "en" : "pt-BR",
    );
    assert.match(
      await p.locator("#hero [download]").getAttribute("href"),
      en ? /Flutter-EN.pdf/ : /Flutter.pdf/,
    );
    const copy = (await p.locator(".position").innerText())
      .replace(/\s+/g, " ")
      .trim();
    assert.equal(
      copy,
      en
        ? "I build apps, websites, and games. You can try some of them right here."
        : "Crio aplicativos, sites e jogos. Alguns deles você pode experimentar aqui mesmo.",
    );
    assert.equal(
      await p.locator(".position strong").innerText(),
      en ? "apps, websites, and games" : "aplicativos, sites e jogos",
    );
    assert(
      (
        await p
          .locator('meta[property="og:description"]')
          .getAttribute("content")
      ).startsWith(copy),
    );
    assert.match(
      await p
        .locator('.product-story[data-product="infinitepay"] p')
        .textContent(),
      /Pix/,
    );
    assert.match(
      await p.locator('.product-story[data-product="jim"] p').textContent(),
      en ? /contactless.*payment link/ : /aproximação.*link de pagamento/,
    );
    await p.locator(".skip").focus();
    await p.keyboard.press("Enter");
    await p.waitForURL(base + "#cloudwalk");
    await click("#mast .language");
    await p.waitForURL(root + (en ? "" : "en/") + "#cloudwalk");
    await p.goto(base + "#onda");
    await click("#continue");
    await p.waitForURL(base + "#projetos");
    await click("#continue");
    await p.waitForURL(base + "#cloudwalk");
    await click("#menu");
    assert.equal(
      await p.evaluate(() => document.activeElement.hash),
      "#inicio",
    );
    await p.keyboard.press("Escape");
    await click("#links ~ #menu");
    await click('#links a[href="#inicio"]');
    await click("#hero button");
    await click(".dock button");
    assert.match(await p.locator(".about").innerText(), /Blender/);
    await p.keyboard.press("Escape");
    for (const { id, demo, name } of stories) {
      const url = base + "work/" + id + "/";
      await p.goto(url);
      assert((await p.title()).includes(name));
      assert.equal(await p.locator("main h1").count(), 1);
      assert.equal(
        await p.locator(".language").getAttribute("href"),
        (en ? "/" : "/en/") + "work/" + id + "/",
      );
      assert.equal(
        await p.locator(".cover img").evaluate((el) => el.naturalWidth > 0),
        true,
      );
      for (const [width, height] of [
        [320, 568],
        [390, 844],
        [1440, 900],
      ]) {
        await p.setViewportSize({ width, height });
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          url + width,
        );
      }
      await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      const results = await p.evaluate(async () =>
        (
          await axe.run(document, {
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          })
        ).violations.map((v) => v.id),
      );
      assert.deepEqual(results, [], url);
      if (demo) {
        await click(".case-links .primary");
        await p.waitForSelector("#os[open]");
        assert.equal(await p.locator("#ui").getAttribute("data-app"), demo);
        if (demo === "eleva")
          assert.match(
            await p.locator(".total").innerText(),
            en ? /Monthly spending/ : /Gastos do mês/,
          );
        await p.keyboard.press("Escape");
      }
      console.log("PASS", lang + id);
    }
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
