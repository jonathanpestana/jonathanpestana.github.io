import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(process.env.URL || "http://127.0.0.1:4173/");
  await p.waitForSelector("#flat[hidden]", {
    state: "attached",
    timeout: 12000,
  });
  console.log(
    await p.evaluate(() => [
      performance.now(),
      document.getElementById("web").width,
      performance
        .getEntriesByType("resource")
        .map((e) => [e.name.split("/").pop(), e.transferSize]),
    ]),
  );
  await p.waitForTimeout(440);
  console.log(
    await p.evaluate(async () => {
      let sample = [],
        last,
        start;
      await new Promise((resolve) =>
        requestAnimationFrame(function go(now) {
          start ??= now;
          let t = (now - start) / 7500;
          if (last) sample.push([now - last, t]);
          last = now;
          scrollTo({
            top:
              (document.getElementById("inicio").offsetHeight -
                document.querySelector(".stage").clientHeight) *
              t,
            behavior: "instant",
          });
          if (t < 1) requestAnimationFrame(go);
          else resolve(true);
        }),
      );
      return [
        [0, 1],
        [0.01, 0.238],
        [0.32, 0.68],
        [0.78, 0.94],
      ].map(([a, b]) => {
        const s = sample
          .filter((d) => d[1] > a && d[1] < b)
          .map((d) => d[0])
          .sort((a, b) => a - b);
        return {
          range: [a, b],
          n: s.length,
          p50: s[Math.floor(0.5 * s.length)],
          p95: s[Math.floor(0.95 * s.length)],
          max: s.at(-1),
          slow: s.filter((t) => t > 34).length,
        };
      });
    }),
  );
} finally {
  await b.close();
}
