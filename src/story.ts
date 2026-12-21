import { local } from "./locale";
import { frame, smooth, type Frame } from "./timeline";
const $ = <E extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as E;
export function initStory() {
  const header = $("mast"),
    stage = document.querySelector(".stage")!,
    intro = $("inicio"),
    shadow = $("shadow"),
    hero = $("hero"),
    elm = $("eleva"),
    draft = $("draft"),
    next = $<HTMLAnchorElement>("continue"),
    links = $("links"),
    hit = $("hit"),
    menu = $("menu"),
    flat = $("flat"),
    pic = $<HTMLImageElement>("flat-art"),
    canvas = $<HTMLCanvasElement>("web");
  const small = matchMedia("(max-aspect-ratio:11/10), (max-width:720px)"),
    landscape = matchMedia("(max-height:550px) and (orientation:landscape)"),
    reduce = matchMedia("(prefers-reduced-motion:reduce)");
  let w = 1,
    h = 1,
    len = 1,
    start = 0,
    mobile = false,
    pending = false,
    prev = -1;
  let lastDraw = 0,
    tiltX = 0,
    tiltY = 0,
    aimX = 0,
    aimY = 0;
  function resetTilt() {
    aimX = 0;
    aimY = 0;
    schedule();
  }
  hit.onpointermove = (e) => {
    if (mobile || e.pointerType !== "mouse" || reduce.matches) return;
    const b = hit.getBoundingClientRect();
    aimX = ((e.clientX - b.left) / b.width - 0.5) * 0.16;
    aimY = ((e.clientY - b.top) / b.height - 0.5) * 0.12;
    schedule();
  };
  hit.onpointerleave = resetTilt;
  hit.onclick = resetTilt;
  let paint: ((f: Frame) => void) | undefined;
  function toggle(state = false) {
    header.classList.toggle("menu-open", state);
    menu.setAttribute("aria-expanded", String(state));
  }
  menu.onclick = () => {
    const opening = !header.classList.contains("menu-open");
    toggle(opening);
    if (opening) links.querySelector("a")?.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target as Node)) toggle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("menu-open")) {
      toggle();
      menu.focus();
    }
  });
  header.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !header.contains(e.relatedTarget as Node)) toggle();
  });
  function update() {
    pending = false;
    const off = scrollY - start;
    const t0 = Math.max(0, Math.min(1, off / len));
    let t =
      reduce.matches || !paint ? (t0 < 0.32 ? 0 : t0 < 0.68 ? 0.5 : 1) : t0;
    if (
      prev >= 0 &&
      paint &&
      !reduce.matches &&
      off >= 0 &&
      off <= len &&
      Math.abs(t0 - prev) < 0.175 &&
      Math.abs(t0 - prev) > 0.00012
    ) {
      const fraction =
        1 -
        Math.exp(-Math.max(8, Math.min(34, performance.now() - lastDraw)) / 45);
      t = prev + (t0 - prev) * fraction;
      schedule();
    }
    lastDraw = performance.now();
    const section =
      $("contato").getBoundingClientRect().top < h * 0.55 ||
      window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4
        ? "contato"
        : $("trajetoria").getBoundingClientRect().top < h * 0.44
          ? "trajetoria"
          : t >= 0.47
            ? "projetos"
            : "inicio";
    header.classList.toggle("solid", off > len + 10);
    for (const link of links.querySelectorAll("a")) {
      if (link.hash === "#" + section)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const doTilt = tiltX !== aimX || tiltY !== aimY;
    if (t === prev && !doTilt) return;
    if (doTilt) {
      tiltX += 0.16 * (aimX - tiltX);
      tiltY += 0.16 * (aimY - tiltY);
      if (Math.abs(aimX - tiltX) < 0.0003 && Math.abs(aimY - tiltY) < 0.0003) {
        tiltX = aimX;
        tiltY = aimY;
      } else schedule();
    }
    prev = t;
    const f = frame(t, w, h, mobile);
    const { move, zoom } = f;
    if (!mobile && !reduce.matches) {
      const weight = 1 - move + 0.65 * zoom;
      f.yaw += weight * tiltX;
      f.pitch += weight * tiltY;
      f.roll += weight * tiltX * 0.2;
    }
    const a = 1 - smooth(t, 0.006, mobile ? 0.078 : 0.104),
      b = smooth(t, mobile ? 0.907 : 0.859, 0.962);
    const transit = t > 0.05 && t < 0.94;
    header.classList.toggle("travel", transit);
    const shadowX = mobile ? 0.345 : 0.634;
    shadow.style.left = (shadowX + (0.5 - shadowX) * move) * w + "px";
    shadow.style.setProperty("--angle", (1 - move) * 6 + "deg");
    shadow.style.setProperty("--rest", String(zoom));
    shadow.style.top = f.y + (729 + 12 * zoom) * f.k + "px";
    shadow.style.opacity = String(1 - smooth(t, 0, 0.15) + zoom);
    (document.querySelector(".spot") as HTMLElement).style.opacity = String(a);
    hero.style.opacity = String(a);
    hero.style.scale = mobile ? String(1 - 0.17 * smooth(t, 0, 0.078)) : "";
    hero.style.translate = mobile
      ? "0 " + -smooth(t, 0, 0.078) * 4.4 + "svh"
      : -move * 21 + "vw 0";
    hero.inert = a < 0.72;
    elm.style.opacity = String(b);
    elm.inert = b < 0.72;
    elm.style.translate = "0 " + (1 - b) * (mobile ? 0 : 3) + "vh";
    hit.style.display = Math.max(a, b) > 0.7 ? "block" : "none";
    hit.classList.toggle("end", b > 0.7);
    hit.dataset.open = b > 0.7 ? "eleva" : "home";
    hit.setAttribute(
      "aria-label",
      b > 0.7
        ? local("Abrir prévia do Eleva", "Open Eleva demo")
        : local("Abrir o JP OS", "Open JP OS"),
    );
    draft.style.opacity = String(
      smooth(t, 0.24, 0.336) * (1 - smooth(t, 0.503, 0.535)),
    );
    $("scale").style.opacity = mobile
      ? "0"
      : String(smooth(t, 0.244, 0.315) * (1 - smooth(t, 0.584, 0.696)));
    $("count").textContent = t < 0.6 ? "01" : "02";
    const [dest, label] =
      t < 0.36
        ? ["onda", local("Ver desenho técnico", "View blueprint")]
        : t < 0.8
          ? ["projetos", local("Conhecer o Eleva", "Explore Eleva")]
          : [
              "cloudwalk",
              local("Ver projetos da CloudWalk", "See CloudWalk projects"),
            ];
    next.href = "#" + dest;
    next.setAttribute("aria-label", label);
    const ruler = next.parentElement!;
    ruler.classList.toggle("in-transit", transit);
    if (paint) {
      paint(f);
      flat.hidden = true;
    } else {
      flat.hidden = false;
      const name = t < 0.29 ? "intro" : t < 0.765 ? "onda" : "eleva";
      const url =
        "/" +
        name +
        (name !== "intro" ? local("", "-en") : "") +
        (mobile ? "-m" : "") +
        ".webp";
      if (pic.hasAttribute("srcset") || pic.getAttribute("src") !== url) {
        pic.src = url;
        pic.removeAttribute("srcset");
      }
      flat.dataset.scene = name;
    }
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  function anchorProgress() {
    return location.hash === "#onda"
      ? 0.5
      : location.hash === "#projetos"
        ? 0.975
        : null;
  }
  function layout() {
    // Preserve a bookmarked frame on resize without interrupting manual scrolling.
    const at = anchorProgress();
    const pinned =
      at !== null && len > 1 && Math.abs(scrollY - start - len * at) < 2;
    const oldLen = len;
    w = stage.clientWidth;
    h = stage.clientHeight;
    start = intro.getBoundingClientRect().top + scrollY;
    len = intro.offsetHeight - h;
    if (pinned && oldLen !== len)
      window.scrollTo({ top: start + len * at, behavior: "instant" });
    mobile = small.matches && !landscape.matches;
    prev = -1;
    update();
  }
  function lose() {
    paint = undefined;
    canvas.hidden = true;
    layout();
  }
  async function load() {
    try {
      if (
        !canvas.getContext("webgl2", {
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        })
      )
        return;
      const module = await import("./stage");
      paint = await module.makeStage(canvas);
      canvas.hidden = false;
      layout();
    } catch (e) {
      console.warn("Usando os quadros estáticos.", e);
      lose();
    }
  }
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lose();
  });
  canvas.addEventListener("webglcontextrestored", load);
  new ResizeObserver(layout).observe(stage);
  reduce.addEventListener("change", layout);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", layout);
  window.addEventListener("pageshow", (event) => {
    layout();
    // The browser may restore a pixel offset computed before its toolbar settled.
    const at = anchorProgress();
    if (event.persisted || at === null) return;
    requestAnimationFrame(() => {
      const target = start + len * at;
      if (Math.abs(scrollY - target) < len * 0.05)
        window.scrollTo({ top: target, behavior: "instant" });
    });
  });
  layout();
  load();
}
