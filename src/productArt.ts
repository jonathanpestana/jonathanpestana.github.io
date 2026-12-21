import { surface } from "./graphics";

// Editorial launch posters for the portfolio, using only the public store icons.
export function productArt(name: "InfinitePay" | "Jim", refresh: () => void) {
  const c = surface(703, 1473);
  const pay = name === "InfinitePay";
  const tint = pay ? "#72ff45" : "#ff611b";
  const field = c.createLinearGradient(0, 0, 220, 1473);
  field.addColorStop(0, pay ? "#131426" : "#221711");
  field.addColorStop(0.48, pay ? "#0a0a16" : "#100a09");
  field.addColorStop(1, pay ? "#18192b" : "#331009");
  c.fillStyle = field;
  c.fillRect(0, 0, 703, 1473);
  function glow(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    c.fillStyle = g;
    c.fillRect(0, 0, 703, 1473);
  }
  glow(360, 570, 375, tint + "1f");
  glow(130, 1260, 540, pay ? "#0edc8848" : "#ff400050");
  glow(595, 1240, 465, pay ? "#dfff0040" : "#ff5c0070");
  const silk = c.createLinearGradient(0, 0, 703, 0);
  silk.addColorStop(0, pay ? "#1cef93" : "#ff2e00");
  silk.addColorStop(0.42, pay ? "#97ff51" : "#ff7427");
  silk.addColorStop(0.72, pay ? "#f3ff51" : "#ffb066");
  silk.addColorStop(1, pay ? "#ffe625" : "#ff4900");
  c.save();
  c.globalCompositeOperation = "lighter";
  // The lower curves echo the technical drawing in the opening scene.
  for (let i = 0; i < 65; i++) {
    const u = (i - 32) / 32;
    c.beginPath();
    if (pay) {
      c.moveTo(-70, 1120 + u * 174);
      c.bezierCurveTo(
        170,
        1435 + u * 180,
        450,
        1455 - u * 280,
        800,
        915 + u * 180,
      );
    } else {
      c.moveTo(-55, 1390 + u * 155);
      c.bezierCurveTo(
        210,
        1280 - 275 * u,
        385,
        1320 + 195 * u,
        815,
        965 + u * 247,
      );
    }
    c.lineWidth = 1.4;
    c.strokeStyle = silk;
    c.globalAlpha = 0.12 + 0.49 * (1 - u * u);
    c.stroke();
    if (i % 6 === 0) {
      c.lineWidth = 11;
      c.globalAlpha = 0.047;
      c.stroke();
    }
  }
  c.restore();
  c.textAlign = "center";
  c.fillStyle = "#fffdfa";
  c.letterSpacing = "-3px";
  c.font = "740 68px Inter";
  c.fillText(name, 351.5, 842);
  c.letterSpacing = "0px";
  c.fillStyle = "#e6e4de";
  c.font = "500 29px DM";
  c.fillText("CloudWalk", 351.5, 907);
  const icon = new Image();
  icon.onload = () => {
    c.drawImage(icon, 225, 489, 253, 253);
    refresh();
  };
  icon.src = pay ? "/products/infinitepay.png" : "/products/jim.webp";
  return c.canvas;
}
