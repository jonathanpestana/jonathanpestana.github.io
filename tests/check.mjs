import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";

const server = process.env.URL
  ? null
  : await preview({
      preview: { host: "127.0.0.1", port: 4292, strictPort: true },
    });
const root = process.env.URL || "http://127.0.0.1:4292/";
let errors = [];
async function test(width, height, disable = false, reduce = false) {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    args: disable
      ? ["--disable-webgl"]
      : ["--enable-gpu", "--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width, height },
      colorScheme: width === 1440 ? "light" : "dark",
      hasTouch: width < 600,
      reducedMotion: reduce ? "reduce" : "no-preference",
      permissions: ["clipboard-write", "clipboard-read"],
    });
    p.setDefaultTimeout(15000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (resp) => {
      if (resp.status() >= 400) errors.push(resp.status() + resp.url());
    });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (t) => (window.testMail = t),
          readText: async () => window.testMail,
        },
      }),
    );
    if (width === 1440) {
      await p.addInitScript(() => {
        window.draws = 0;
        const gl = WebGL2RenderingContext.prototype;
        for (const method of ["drawElements", "drawArrays"]) {
          const draw = gl[method];
          gl[method] = function (...args) {
            if (this.canvas.id === "web") window.draws++;
            return draw.apply(this, args);
          };
        }
      });
    }
    await p.goto(root);
    if (!disable)
      await p.waitForSelector("#flat[hidden]", { state: "attached" });
    else
      await p.waitForFunction(
        () => document.querySelector("#flat-art").naturalWidth > 0,
      );
    const click = (s) => p.locator(s).click();
    assert.equal(await p.locator("#motion").isVisible(), reduce);
    if (width === 1440) {
      await p.waitForFunction(() => window.draws > 0);
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.locator("#motion").waitFor();
      await p.evaluate(() => {
        const top = document.querySelector("#projetos").offsetTop * 0.1;
        scrollTo({ top, behavior: "instant" });
      });
      const angle = () =>
        p
          .locator("#shadow")
          .evaluate((el) => el.style.getPropertyValue("--angle"));
      assert.equal(await angle(), "6deg");
      const count = await p.evaluate(() => window.draws);
      await click("#motion");
      await p.waitForFunction((n) => window.draws > n, count);
      const tilt = parseFloat(await angle());
      assert(tilt > 0 && tilt < 6, "Expected an intermediate 3D frame");
      await click("#motion");
      assert.equal(await angle(), "6deg");
      await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await p.locator("#motion").waitFor({ state: "hidden" });
    }
    const snap = async () => {
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      return p.evaluate(() => scrollY);
    };
    await snap();
    const verifyLight = async () => {
      assert.equal(await p.locator("#theme, #themes").count(), 0);
      assert.equal(
        await p
          .locator("html")
          .evaluate((el) => getComputedStyle(el).backgroundColor),
        "rgb(238, 232, 225)",
      );
      assert.equal(
        await p
          .locator("html")
          .evaluate((el) => getComputedStyle(el).colorScheme),
        "light only",
      );
    };
    await verifyLight();
    await p.emulateMedia({ colorScheme: width === 1440 ? "dark" : "light" });
    await verifyLight();
    assert.equal(
      await p.locator("#hero .dash").innerText(),
      "Software Engineer",
    );
    assert.deepEqual(
      await p
        .locator("#links a")
        .evaluateAll((list) => list.map((a) => a.hash)),
      ["#inicio", "#projetos", "#trajetoria", "#contato"],
    );
    await click("#hero [data-open]");
    await click('.appgrid [data-open="eleva"]');
    assert.equal(await p.locator(".total strong").innerText(), "R$ 1.240,00");
    await click('[data-step="-1"]');
    assert.equal(await p.locator(".total strong").innerText(), "R$ 980,00");
    await click('[data-detail="0"]');
    assert.equal(await p.locator(".total strong").innerText(), "R$ 540,00");
    await click("[data-summary]");
    await click('[data-month="7"]');
    await click("#home-bar");
    await click('.appgrid [data-open="orbit"]');
    await click('[data-task="0"]');
    assert.equal(await p.locator(".circle").innerText(), "25%");
    await click("#home-bar");
    await click('.appgrid [data-open="node"]');
    for (let i = 0; i < 5; i++) await click("[data-mine]");
    await click("[data-upgrade]");
    assert.equal(await p.locator(".servers .on").count(), 2);
    await click("#home-bar");
    await click('.appgrid [data-open="chat"]');
    await click('[data-faq="1"]');
    assert.match(await p.locator(".answer").innerText(), /Jim/);
    await click('#ui [data-open="contact"]');
    assert.equal(await p.locator("#ui a").count(), 4);
    await click("#home-bar");
    await click('.appgrid [data-open="settings"]');
    await click('[data-color="1"]');
    await click(".second");
    await p.keyboard.press("Escape");
    assert.equal(await snap(), 0);
    const download = p.waitForEvent("download");
    await click("#hero [download]");
    assert.equal(
      (await download).suggestedFilename(),
      "Jonathan-Pestana-Flutter.pdf",
    );
    await click("#continue");
    await p.waitForFunction(
      () =>
        location.hash === "#onda" &&
        Math.abs(
          scrollY / document.querySelector("#projetos").offsetTop - 0.5,
        ) < 0.002,
    );
    await p.waitForTimeout(490);
    if (disable)
      assert.match(await p.locator("#flat-art").getAttribute("src"), /onda/);
    assert.equal(
      await p.locator("#draft").evaluate((el) => el.style.opacity),
      "1",
    );
    await p.evaluate(() =>
      scrollBy({ top: innerHeight * 1.8, behavior: "instant" }),
    );
    await p.waitForTimeout(550);
    await p.evaluate(() =>
      document
        .querySelector("#projetos")
        .scrollIntoView({ behavior: "instant" }),
    );
    await p.waitForTimeout(500);
    let where = await snap();
    await click(".el-right button");
    await click("#exit");
    await p.waitForTimeout(270);
    assert(Math.abs(where - (await snap())) < 2, "Scroll changed after exit");
    const nav = async (id) => {
      if (await p.locator("#menu").isVisible()) await click("#menu");
      await click('#links a[href="#' + id + '"]');
      await p.waitForFunction(
        (id) =>
          location.hash === "#" + id &&
          document.querySelector("#" + id).getBoundingClientRect().top <
            innerHeight * 0.35,
        id,
      );
      await p.waitForTimeout(550);
    };
    await nav("trajetoria");
    await click("details:nth-of-type(2) summary");
    assert(await p.locator("details:nth-of-type(2)").evaluate((d) => d.open));
    await nav("contato");
    await click(".mail button");
    assert.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      "jonpestana.dev@gmail.com",
    );
    await click("footer a");
    await p.waitForFunction(() => scrollY === 0);
    await p.waitForTimeout(390);
    await snap();
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      width,
      height,
      disable ? "sem WebGL" : "WebGL",
      reduce ? "reduzido" : "normal",
    );
  } finally {
    await b.close();
  }
}
try {
  await test(1440, 900);
  await test(390, 844);
  await test(1280, 720, true, true);
} finally {
  await server?.close();
}
