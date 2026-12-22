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
    products = $("products"),
    productLayers = products.querySelectorAll<HTMLElement>("[data-product]"),
    switches =
      products.querySelectorAll<HTMLAnchorElement>(".product-switch a"),
    mainStop = $("projetos"),
    secondStop = $("jim"),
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
  // A page-local choice keeps the system preference intact on future visits.
  let reduced = reduce.matches;
  const motion = document.createElement("button");
  motion.id = "motion";
  motion.type = "button";
  motion.hidden = !reduce.matches;
  motion.textContent = local("Animações", "Animations");
  motion.setAttribute("aria-pressed", "false");
  next.before(motion);
  function setMotion(limit: boolean) {
    reduced = limit;
    motion.hidden = !reduce.matches;
    motion.setAttribute("aria-pressed", String(!limit));
    if (limit) tiltX = tiltY = aimX = aimY = 0;
    layout();
  }
  motion.onclick = () => setMotion(!reduced);
  let w = 1,
    h = 1,
    len = 1,
    step = 1,
    prevChapter = -1,
    position = 0,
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
    if (mobile || e.pointerType !== "mouse" || reduced) return;
    const b = hit.getBoundingClientRect();
    aimX = ((e.clientX - b.left) / b.width - 0.5) * 0.16;
    aimY = ((e.clientY - b.top) / b.height - 0.5) * 0.12;
    schedule();
  };
  hit.onpointerleave = resetTilt;
  hit.onclick = resetTilt;
  let paint: ((f: Frame, chapter: number) => void) | undefined;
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
  let cover: HTMLImageElement | undefined;
  function clearCover() {
    cover?.remove();
    cover = undefined;
  }
  function update() {
    pending = false;
    const off = scrollY - start;
    const travel = Math.min(2, Math.max(0, (off - len) / step));
    const still = reduced || !paint;
    // Always finish a screen change, even when the wheel stops between anchors.
    // A reversed scroll can turn the same animation around mid-flight.
    const target = Math.round(travel);
    if (still || prev < 0 || off < len || Math.abs(position - target) > 1.1) {
      position = target;
    } else if (position !== target) {
      const delta = Math.min(48, performance.now() - lastDraw) / 420;
      position +=
        Math.sign(target - position) *
        Math.min(delta, Math.abs(target - position));
      if (position !== target) schedule();
    }
    const chapter = smooth(position, 0, 1) + smooth(position, 1, 2);
    const t0 = Math.max(0, Math.min(1, off / len));
    let t = still ? (t0 < 0.32 ? 0 : t0 < 0.68 ? 0.5 : 1) : t0;
    if (
      prev >= 0 &&
      paint &&
      !reduced &&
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
    header.classList.toggle("solid", off > len + step * 2.17 + 10);
    for (const link of links.querySelectorAll("a")) {
      if (link.hash === "#" + section)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const doTilt = tiltX !== aimX || tiltY !== aimY;
    if (t === prev && !doTilt && chapter === prevChapter) return;
    prevChapter = chapter;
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
    if (!mobile && !reduced) {
      const weight = 1 - move + 0.65 * zoom;
      f.yaw += weight * tiltX;
      f.pitch += weight * tiltY;
      f.roll += weight * tiltX * 0.2;
    }
    const entered = smooth(chapter, 0, 1);
    const swap = smooth(chapter, 1, 2);
    if (mobile) {
      f.k *= 1 - entered * 0.14;
      f.y -= entered * h * 0.053;
    }
    const a = 1 - smooth(t, 0.006, mobile ? 0.078 : 0.104),
      b =
        smooth(t, mobile ? 0.907 : 0.859, 0.962) *
        (1 - smooth(entered, 0, 0.53));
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
    elm.style.translate =
      "0 " + ((1 - b) * (mobile ? 0 : 3) - entered * 5) + "vh";
    products.style.opacity = String(smooth(entered, 0.44, 1));
    products.inert = entered < 0.64;
    products.style.translate = "0 " + (1 - entered) * 5 + "vh";
    for (const layer of productLayers) {
      const isJim = layer.dataset.product === "jim";
      const reveal = isJim ? smooth(swap, 0.48, 1) : 1 - smooth(swap, 0, 0.52);
      layer.style.opacity = String(reveal);
      layer.style.translate = "0 " + (isJim ? 1 - swap : -swap) * 4 + "vh";
      layer.inert = isJim ? swap < 0.5 : swap >= 0.5;
    }
    switches.forEach((link, i) => {
      if (i === Math.round(swap)) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    $("visual").classList.toggle("branded", chapter > 0);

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
          : chapter >= 1.5
            ? [
                "laboratorio",
                local("Ver projetos autorais", "View personal projects"),
              ]
            : chapter >= 0.5
              ? ["jim", local("Conhecer o Jim", "Explore Jim")]
              : [
                  "cloudwalk",
                  local("Ver projetos da CloudWalk", "See CloudWalk projects"),
                ];
    next.href = "#" + dest;
    next.setAttribute("aria-label", label);
    const ruler = next.parentElement!;
    ruler.classList.toggle("in-transit", transit);
    if (paint || reduced) clearCover();
    if (paint) {
      paint(f, chapter);
      flat.hidden = true;
    } else {
      flat.hidden = false;
      const name =
        chapter === 2
          ? "jim"
          : chapter === 1
            ? "infinitepay"
            : t < 0.29
              ? "intro"
              : t < 0.765
                ? "onda"
                : "eleva";
      const url =
        "/" +
        name +
        (name === "onda" || name === "eleva" ? local("", "-en") : "") +
        (mobile ? "-m" : "") +
        ".webp";
      if (pic.hasAttribute("srcset") || pic.getAttribute("src") !== url) {
        if (!reduced && pic.complete && pic.naturalWidth) {
          clearCover();
          cover = new Image();
          cover.alt = "";
          cover.src = pic.currentSrc;
          cover.style.cssText =
            "position:absolute;inset:0;width:100%;height:100%";
          flat.append(cover);
        }
        pic.src = url;
        pic.removeAttribute("srcset");
        const layer = cover;
        if (layer) {
          const reveal = () => {
            if (cover !== layer || pic.getAttribute("src") !== url) return;
            const fade = layer.animate({ opacity: [1, 0] }, 240);
            fade.onfinish = () => {
              if (cover === layer) clearCover();
            };
          };
          pic.decode().then(reveal, reveal);
        }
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
  function anchorOffset() {
    switch (location.hash) {
      case "#onda":
        return len * 0.5;
      case "#projetos":
        return len;
      case "#cloudwalk":
        return len + step;
      case "#jim":
        return len + step * 2;
      default:
        return null;
    }
  }
  function layout() {
    const at = anchorOffset();
    const pinned = at !== null && len > 1 && Math.abs(scrollY - start - at) < 2;
    w = stage.clientWidth;
    h = stage.clientHeight;
    start = intro.getBoundingClientRect().top + scrollY;
    len = mainStop.offsetTop;
    step = (secondStop.offsetTop - len) / 2;
    const target = anchorOffset();
    if (pinned && target !== null && target !== at)
      window.scrollTo({ top: start + target, behavior: "instant" });
    mobile = small.matches && !landscape.matches;
    prev = -1;
    update();
  }
  let generation = 0;
  let suspended: typeof paint;
  function lose() {
    generation++;
    paint = undefined;
    canvas.hidden = true;
    layout();
  }
  async function load() {
    const id = ++generation;
    try {
      const gl =
        canvas.getContext("webgl2", {
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }) ||
        canvas.getContext("webgl2", { alpha: true, antialias: true }) ||
        canvas.getContext("webgl2", { alpha: true, antialias: false });
      if (!gl) throw new Error("WebGL 2 unavailable");
      const module = await import("./stage");
      if (id !== generation || gl.isContextLost()) return;
      const draw = await module.makeStage(canvas, () => {
        prevChapter = -1;
        schedule();
      });
      if (id !== generation || gl.isContextLost()) return;
      paint = draw;
      canvas.hidden = false;
      layout();
    } catch (e) {
      if (id !== generation) return;
      console.warn("Usando os quadros estáticos.", e);
      lose();
    }
  }
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    suspended = paint;
    lose();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    // Three.js restores its renderer during the same event. Reuse the scene.
    const id = generation;
    requestAnimationFrame(() => {
      if (id !== generation) return;
      if (!suspended) return void load();
      paint = suspended;
      suspended = undefined;
      canvas.hidden = false;
      layout();
    });
  });
  new ResizeObserver(layout).observe(stage);
  reduce.addEventListener("change", () => setMotion(reduce.matches));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", layout);
  window.addEventListener("pageshow", (event) => {
    layout();
    // The browser may restore a pixel offset computed before its toolbar settled.
    const at = anchorOffset();
    if (event.persisted || at === null) return;
    requestAnimationFrame(() => {
      const target = start + at;
      if (Math.abs(scrollY - target) < len * 0.05)
        window.scrollTo({ top: target, behavior: "instant" });
    });
  });
  layout();
  load();
}
