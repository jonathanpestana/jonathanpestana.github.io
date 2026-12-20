import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", console.error);
await p.goto(process.env.URL || "http://127.0.0.1:4173/");
await p.waitForTimeout(650);
for (const [width, height] of [
  [320, 568],
  [360, 800],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [720, 600],
  [844, 390],
  [667, 375],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
]) {
  await p.setViewportSize({ width, height });
  await p.waitForTimeout(100);
  console.log(
    width,
    height,
    await p.evaluate(() => {
      const rect = (q) => document.querySelector(q).getBoundingClientRect();
      let out = [];
      let el = document.querySelector(".el-right h3"),
        lines = Math.round(
          rect(".el-right h3").height /
            parseFloat(getComputedStyle(el).lineHeight),
        );
      let mobile =
        matchMedia("(max-aspect-ratio:11/10), (max-width:720px)").matches &&
        !matchMedia("(max-height:550px) and (orientation:landscape)").matches;
      let gap = rect("h1").top - rect("#mast").bottom;
      if (gap < 0) out.push(["gap", gap]);
      if (document.documentElement.scrollWidth > innerWidth)
        out.push(["overflow", document.documentElement.scrollWidth]);
      if (mobile ? lines !== 1 : lines > 2) out.push(["lines", lines]);
      if (mobile && rect(".el-right").bottom > rect(".ruler").top)
        out.push(["ruler", rect(".el-right").bottom - rect(".ruler").top]);
      if (rect("#hero").right > innerWidth)
        out.push(["hero", rect("#hero").right]);
      return out;
    }),
  );
}
await b.close();
