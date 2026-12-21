import { local } from "./locale";
type Ctx = CanvasRenderingContext2D;
const pi = Math.PI;
export function surface(w: number, h: number, dpr = 1) {
  const el = document.createElement("canvas");
  el.width = w * dpr;
  el.height = h * dpr;
  const ctx = el.getContext("2d")!;
  ctx.scale(dpr, dpr);
  return ctx;
}
function box(
  c: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient | null = null,
  stroke?: string | null,
  l = 1,
) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.lineWidth = l;
    c.strokeStyle = stroke;
    c.stroke();
  }
}
export function wallpaper(c: Ctx, locked: boolean) {
  c.save();
  c.fillStyle = "#090807";
  c.fillRect(0, 0, 703, 1473);
  // A ruled ribbon. Lines at the far edge roll over the lit fold, then spread
  // behind it and fade into the glass instead of remaining equidistant.
  const strand = (s: number) => {
    const front = Math.max(0, s),
      skirt = Math.max(-s, 0);
    const ax = 196 - 380 * front + 116 * skirt,
      ay = 562 + 114 * front - 40 * skirt;
    const bx = 653 - 196 * front + 114 * skirt,
      by = 796 + 14 * front + 64 * skirt;
    const cx = 412 + 6 * front + 303 * skirt,
      cy = 941 - 9 * front + 170 * skirt;

    c.beginPath();
    c.moveTo(264 - 487 * front + 140 * skirt, -99);
    c.bezierCurveTo(
      -41 - 372 * front + 90 * skirt,
      214,
      ax - 261,
      ay - 125,
      ax,
      ay,
    );
    c.bezierCurveTo(ax + 195, ay + 93, bx + 24 - 34 * front, by - 135, bx, by);
    c.bezierCurveTo(
      bx - 13 + 18 * front,
      by + 72,
      cx + 139 - 110 * front + 17 * skirt,
      cy - 56 + 6 * front,
      cx,
      cy,
    );
    c.bezierCurveTo(
      cx - 315 + 249 * front - 36 * skirt,
      cy + 127 - 14 * front,
      51 + 152 * front + 192 * skirt,
      1086 + 153 * front + 167 * skirt,
      -46 + 251 * front + 190 * skirt,
      1586,
    );
  };
  c.globalCompositeOperation = "lighter";
  for (const [index, w] of [260, 116, 49, 18, 5].entries()) {
    c.filter = "blur(" + w * 0.49 * c.getTransform().a + "px)";
    c.lineWidth = w;
    c.strokeStyle = [
      "#ff360027",
      "#ff30004e",
      "#ff360062",
      "#ff470078",
      "#ffba7288",
    ][index];
    strand(0.015);
    c.stroke();
    if (index < 2) {
      strand(0.34);
      c.stroke();
    }
  }
  c.filter = "none";
  for (let i = -144; i <= 240; i++) {
    const s = i / 240;
    const core = Math.exp(-Math.abs(s) * 14);
    c.lineWidth = 1.85;
    c.strokeStyle =
      "rgba(255," +
      (37 + 84 * core) +
      ",1," +
      ((s < 0 ? 0.015 : 0.038) + 0.2 * core) +
      ")";
    strand(s);
    c.stroke();
  }
  for (let j = -12; j <= 15; j++) {
    const s = j / 15,
      core = Math.exp(-Math.abs(s) * 10);
    const g = c.createLinearGradient(0, 0, 0, 1480);
    const power = (j < 0 ? 0.5 : 1) * (1 - 0.43 * Math.abs(s));
    for (let [a, b] of [
      [0, 0.45],
      [0.23, 0.23],
      [0.41, 0.9],
      [0.57, 1],
      [0.72, 0.81],
      [1, 0.66],
    ]) {
      const warmth = core * 0.83 + 0.17 * b;
      g.addColorStop(
        a,
        "rgba(255," +
          Math.round(85 + 134 * warmth) +
          "," +
          Math.round(7 + 110 * core) +
          "," +
          Math.min(1, power * b + core * 0.61) +
          ")",
      );
    }
    c.lineWidth = j === 0 ? 3.15 : j % 4 === 0 ? 2.65 : 2.1;
    c.strokeStyle = g;
    strand(s);
    c.stroke();
  }
  const sheen = c.createLinearGradient(0, 0, 0, 1473);
  sheen.addColorStop(0, "#ffc66f18");
  sheen.addColorStop(0.34, "#ffd76d20");
  sheen.addColorStop(0.54, "#ff5200c0");
  sheen.addColorStop(0.64, "#ff9a3280");
  sheen.addColorStop(0.97, "#ff550060");
  c.lineWidth = 1.6;
  c.strokeStyle = sheen;
  for (let i = 0; i < 15; i++) {
    strand(i / 15);
    c.stroke();
  }
  c.globalCompositeOperation = "source-over";
  if (locked) {
    c.textAlign = "center";
    c.fillStyle = "#fffdfb";
    c.font = "290 173px Inter";
    c.letterSpacing = "-6px";
    c.fillText("09:41", 356, 388);
    c.font = "430 34px Inter";
    c.letterSpacing = "11px";
    c.fillText("JP OS", 359, 459);
  }
  c.restore();
}
function display(c: Ctx, wire: boolean) {
  const ink = wire ? "#281f19" : "#fffcfa",
    thin = wire ? "#62564d" : "#746f69",
    red = wire ? ink : "#ff5300";
  c.save();
  if (!wire) {
    let grad = c.createLinearGradient(0, 0, 590, 1300);
    grad.addColorStop(0, "#1a1919");
    grad.addColorStop(0.58, "#100f0f");
    grad.addColorStop(1, "#111112");
    c.fillStyle = grad;
    c.fillRect(0, 0, 703, 1473);
  }
  const text = (s: string, x: number, y: number, n: number, w = 450) => {
    c.fillStyle = ink;
    c.font = w + " " + n + "px Inter";
    c.letterSpacing = -n * 0.04 + "px";
    c.fillText(s, x, y);
  };
  const line = (
    x: number,
    y: number,
    u: number,
    v: number,
    wide = 1,
    col = thin,
  ) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.lineWidth = wide;
    c.strokeStyle = col;
    c.stroke();
  };
  if (wire) {
    box(c, 32, 131, 639, 125, 28, null, thin, 0.85);
    line(166, 158, 166, 226, 1.2, ink);
    for (let i = 2; i >= 0; i--) {
      let y = 160 + i * 15;
      c.beginPath();
      c.moveTo(70, y + 17);
      c.lineTo(104, y);
      c.lineTo(138, y + 17);
      c.lineTo(104, y + 34);
      c.closePath();
      c.fillStyle = "#f2ece6";
      c.strokeStyle = ink;
      c.lineWidth = 1.3;
      c.fill();
      c.stroke();
    }
    text("Eleva Finance", 191, 204, 39, 415);
    box(c, 572, 157, 70, 67, 17, null, ink, 1.1);
    for (let i = -1; i <= 1; i++)
      line(591, 190 + i * 11.5, 623, 190 + i * 11.5, 2, ink);
    box(c, 32, 277, 639, 352, 32, null, thin, 0.85);
    box(c, 62, 300, 257, 48, 13, null, thin, 0.85);
    box(c, 455, 300, 183, 48, 13, null, thin, 0.85);
    c.save();
    c.translate(44, 584);
    c.scale(45 / 91, 45 / 91);
    c.font = "490 91px Inter";
    c.letterSpacing = "-3px";
    c.fillStyle = ink;
    c.fillText("R$ 1.240,00", 0, 0);
    c.restore();
  } else {
    for (let i = 0; i < 3; i++) {
      const x = 69 + i * 25;
      const y = 164 - i * 17;
      c.fillStyle = red;
      c.beginPath();
      c.moveTo(x, y + 10);
      c.quadraticCurveTo(x, y + 6, x + 5, y + 2);
      c.lineTo(x + 13, y - 4);
      c.quadraticCurveTo(x + 21, y - 10, x + 21, y);
      c.lineTo(x + 21, 186);
      c.quadraticCurveTo(x + 21, 195, x + 12, 195);
      c.lineTo(x + 8, 195);
      c.quadraticCurveTo(x, 195, x, 186);
      c.fill();
    }
    text("Eleva", 177, 185, 66, 760);
    for (let i = -1; i <= 1; i++)
      line(582, 161 + 14 * i, 630, 161 + 14 * i, 3.3, ink);
    box(c, 40, 256, 623, 96, 24, null, "#5d5a57", 1.55);
    text(local("Agosto", "August"), 274, 317, 37);
    for (const [x, dir] of [
      [84, -1],
      [619, 1],
    ]) {
      line(x, 290, x + dir * 13, 304, 3.4, ink);
      line(x + dir * 13, 304, x, 318, 3.4, ink);
    }
    line(419, 299, 430, 310, 3.3, ink);
    line(430, 310, 441, 299, 3.3, ink);
  }
  if (wire) {
    box(c, 28, 636, 647, 265, 31, null, thin, 0.95);
    [48, 73, 96, 118, 141, 163, 193].forEach((v, i) =>
      box(c, 62 + 84 * i, 856 - v, 67, v, 11, null, thin, 1),
    );
  }
  [
    local("Moradia", "Housing"),
    local("Alimentação", "Food"),
    local("Transporte", "Transport"),
  ].forEach((n, i) => {
    let y = 949 + 112 * i;
    line(53, y + 43, 650, y + 43, 1.45);
    text(n, 145, y, 36);
    text(["R$ 682", "R$ 310", "R$ 248"][i], 492, y, 36);
    text("›", 639, y, 40);
    c.save();
    c.translate(57, y - 33);
    c.scale(1.12, 1.12);
    c.strokeStyle = ink;
    c.lineWidth = 2.7;
    c.lineJoin = "round";
    c.stroke(
      new Path2D(
        [
          "M0 17 L18 0 L36 17 V34 H0 Z",
          "M5 0V14 Q10 24 16 14 V0 M10 0 V35 M31 0Q17 21 31 20V35",
          "M0 0H35V28H0Z M0 17H35 M5 28V34 M30 28V34 M5 22H9 M27 22H31",
        ][i],
      ),
    );
    c.restore();
  });
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(82 + i * 165, 1305);
    c.scale(1.13, 1.13);
    c.strokeStyle = i ? ink : red;
    c.lineWidth = 3;
    c.stroke(
      new Path2D(
        [
          "M0 17 L18 0 L36 17 V34 H0 Z",
          "M5 35V23 M19 35V0 M33 35V12",
          "M0 3H39V34H0Z M0 12H39",
          "M0 36 C0 15 35 15 35 36 M26 9 A8 8 0 1 1 10 9 A8 8 0 1 1 26 9",
        ][i],
      ),
    );
    c.restore();
  }
  box(c, 67, 1379, 68, 5, 2, red);
  c.restore();
}
export function elevaArt(scale: number) {
  const c = surface(703, 1473, scale);
  display(c, false);
  return c.canvas;
}
export function blueprint(scale: number) {
  const g = surface(1020, 1800, scale);
  g.translate(140, 145);
  // A fine grid behind the interface and a second set of construction lines.
  g.globalAlpha = 0.62;
  for (let x = -104; x < 851; x += 6) {
    const major = (x + 104) % 30 === 0;
    box(
      g,
      x,
      -56,
      major ? 0.72 : 0.48,
      1590,
      0,
      major ? "#634f4323" : "#60483216",
    );
  }
  for (let y = -24; y < 1510; y += 6) {
    const major = (y + 24) % 30 === 0;
    box(
      g,
      -108,
      y,
      957,
      major ? 0.7 : 0.48,
      0,
      major ? "#6d55441f" : "#73574614",
    );
  }
  g.globalAlpha = 1;
  for (let x of [-45, 43, 370, 697, 785]) {
    box(
      g,
      x,
      -82,
      x === 370 ? 1 : 0.68,
      1560,
      0,
      x === 370 ? "#44322695" : "#48332b48",
    );
    for (let y of [-26, 266, 386, 656, 985]) {
      if (x >= 0 && x < 740 && y > 0) continue;
      box(g, x - 9, y, 18, 0.88, 0, "#372119bd");
      box(g, x, y - 10, 0.88, 20, 0, "#372119bd");
    }
  }
  for (let y of [-26, 110, 386, 656, 985])
    box(g, -133, y, 1006, 0.7, 0, "#44342855");
  g.setLineDash([5, 3]);
  for (let r of [150, 27]) {
    g.beginPath();
    g.arc(370, 62.5, r, 0, pi * 2);
    g.lineWidth = 0.84;
    g.strokeStyle = "#49382b85";
    g.stroke();
  }
  g.setLineDash([]);
  box(g, 25, 25, 690, 1460, 104, null, "#2e241eb0", 1);
  g.translate(26, 26);
  g.scale(688 / 703, 1458 / 1473);
  display(g, true);
  return g.canvas;
}
