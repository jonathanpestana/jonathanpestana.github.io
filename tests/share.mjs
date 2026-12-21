import { stories } from "../pages/stories.mjs";
// Capture a purpose-built link card with the same WebGL blueprint as the site.
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  args: ["--enable-gpu"],
});
try {
  for (const en of [false, true]) {
    const p = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
    });
    await p.goto(
      (process.env.URL || "http://127.0.0.1:4173/") +
        (en ? "en/" : "") +
        "#onda",
    );
    await p.waitForSelector("#flat[hidden]", { state: "attached" });
    await p.waitForFunction(
      () => document.querySelector("#draft").style.opacity === "1",
    );
    await p.addStyleTag({
      content: `
html,body{scrollbar-width:none}
#mast,.ruler,#draft,#scale,#hero {display:none!important}
#visual {transform:translateX(300px) scale(1.06); mask-image:linear-gradient(90deg,transparent 16%,black 31%)}
.stage{background:#eee8e1}
.titlecard{position:absolute;inset:0 auto 0 58px;width:555px;display:flex;flex-direction:column;justify-content:center;gap:25px}
.titlecard b{font:842 117px/.87 Inter;letter-spacing:-.07em;margin:30px 0 0 -7px}
.titlecard img{width:95px}
.titlecard .dash{font-size:39px}
.titlecard small{font:500 21px/1.35 DM;letter-spacing:-.02em;border-top:1px solid #afa397;padding-top:18px;margin-top:15px;width:525px}
`,
    });
    await p.locator(".stage").evaluate((stage) => {
      const el = document.createElement("div");
      el.className = "titlecard";
      el.innerHTML =
        '<img src="/jp.svg"><b>Jonathan<br>Pestana</b><p class="dash">Software Engineer</p><small>' +
        stage.querySelector("#hero .position").innerHTML +
        "</small>";
      stage.append(el);
    });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(450);
    await p.screenshot({
      path: "public/share" + (en ? "-en" : "") + ".jpg",
      quality: 95,
    });
    for (const story of stories) {
      if (
        process.env.SOCIAL_REFRESH &&
        !["infinitepay", "jim"].includes(story.id)
      )
        continue;
      await p.goto(
        (process.env.URL || "http://127.0.0.1:4173/") +
          (en ? "en/" : "") +
          "work/" +
          story.id +
          "/",
      );
      await p.addStyleTag({
        content: `
      html,body{scrollbar-width:none}
      .case{padding:0 52px}
      .case header{height:135px;border-bottom:1px solid var(--line)}
      .case header .brand{width:91px}
      .case header a:not(.brand),.case-body,.case footer,.case-links {display:none}
      .case header:after{content:"Jonathan Pestana　 /　 Software Engineer";font-size:23px}
      .case-head{grid-template-columns:1fr 1fr;height:450px;border:0;gap:24px}
      .case-head h1{font-size:${story.name.length > 10 ? 76 : 91}px;margin:20px 0}
      .case-head small {font-size:21px}
      .case-head p{font-size:32px;text-wrap:balance}
      .case-head .cover{aspect-ratio:1.64;}
      `,
      });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({
        path: "public/share-" + story.id + (en ? "-en" : "") + ".jpg",
        quality: 94,
      });
    }
    await p.close();
  }
} finally {
  await browser.close();
}
