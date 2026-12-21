// Original editorial illustrations. These are not screens from the products.
const repeat = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const common = (dark) => `<defs>
 <radialGradient id="paper" cx="68%" cy="58%" r="76%"><stop stop-color="${dark ? "#522917" : "#ff9843"}"/><stop offset=".63" stop-color="${dark ? "#1f1e1c" : "#fa500c"}"/><stop offset="1" stop-color="${dark ? "#0e0e0e" : "#da3000"}"/></radialGradient>
 <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffedd8" opacity=".14"/></pattern>
 <linearGradient id="glass" x2=".93" y2="1"><stop stop-color="#e6d2bb" stop-opacity=".52"/><stop offset=".41" stop-color="#413837" stop-opacity=".74"/><stop offset=".8" stop-color="#080707" stop-opacity=".92"/><stop offset="1" stop-color="#372e28"/></linearGradient>
 <linearGradient id="rim" x2="1" y2=".7"><stop stop-color="#fff"/><stop offset=".3" stop-color="#7c6757"/><stop offset=".58" stop-color="#fff"/><stop offset="1" stop-color="#d44d1b"/></linearGradient>
 <radialGradient id="orb" cx=".32" cy=".24" r=".8"><stop stop-color="#ffcd93"/><stop offset=".35" stop-color="#fb752a"/><stop offset=".72" stop-color="#d13404"/><stop offset=".97" stop-color="#88200a"/><stop offset="1" stop-color="#ff9441"/></radialGradient>
 <filter id="blur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10"/></filter>
 </defs><rect width="900" height="486" fill="url(#paper)"/><rect width="900" height="486" fill="url(#grid)"/>
 <path d="M44 72H856M44 414H856" fill="none" stroke="#fff" opacity=".25"/>
 <g stroke="#fff" opacity=".8">${[44, 856].map((x) => [72, 414].map((y) => `<path d="M${x - 8} ${y}h16m-8 -8v16"/>`).join("")).join("")}</g>`;
const identity = `
<g transform="translate(440 240) skewY(-13) scale(1 .91)">
${repeat(3, (i) => `<g transform="translate(${(i - 1) * 86} ${(1 - i) * 44})"><rect x="-190" y="-132" rx="25" width="380" height="264" fill="${i === 1 ? "#ff5800" : "url(#glass)"}" stroke="${i === 1 ? "#ffaf79" : "url(#rim)"}" stroke-width="2"/>${i === 1 ? '<rect x="-190" y="-132" rx="25" width="380" height="264" fill="none" stroke="#ff5e00" stroke-width="8" filter="url(#blur)"/>' : ""}</g>`)}
<g transform="translate(86 -44)">
<g stroke="#fff6e6" fill="none" stroke-linecap="round">
${repeat(13, (i) => `<ellipse rx="${4 + 5 * i}" ry="${9 + 6 * i}" transform="translate(-91 0) rotate(15)" stroke-dasharray="${12 + 1.8 * i} 8 ${35 + 11 * i} 9 ${9 + 3 * i} 5" stroke-width="2.5"/>`)}
<path d="M10 -46h110M10 -20h76M10 5h105" stroke-width="6" opacity=".8"/>
<circle cx="115" cy="69" r="33" fill="#fc4b00" stroke="#ff9146"/>
<path d="M101 69l10 10 19-22" stroke-width="6"/>
</g></g></g>`;
const globe = `<g transform="translate(455 244) rotate(-18)">
 <ellipse rx="306" ry="122" fill="none" stroke="#ffe2bf" opacity=".8"/>
 <circle r="187" fill="#ffbe79" filter="url(#blur)"/>
 <circle r="181" fill="url(#orb)" stroke="#ffeacf" stroke-width="2"/>
 <g fill="none" stroke="#fff0d9" opacity=".72" stroke-width="1.45">
 ${repeat(11, (i) => `<ellipse rx="${Math.sin(i * 0.142) * 181}" ry="181"/>`)}
 ${repeat(19, (i) => {
   let y = Math.sin((i - 9) * 0.155) * 181;
   let dx = Math.sqrt(181 ** 2 - y * y);
   return `<path d="M${-dx} ${y}q${dx} ${dx * 0.22} ${dx * 2} 0"/>`;
 })}
 </g>
 <path d="M-306 0a306 122 0 0 0 612 0" stroke="#fff" fill="none" stroke-width="3"/>
 <g transform="rotate(-14)"><path d="M-245 41Q0 -229 253 5" stroke="#ffdc89" stroke-width="10" filter="url(#blur)" fill="none"/><path d="M-245 41Q0 -229 253 5" stroke="#fff6dc" stroke-width="4" fill="none"/>
 ${[-245, 253].map((x, i) => `<g transform="translate(${x} ${i ? 5 : 41})"><circle r="21" fill="none" stroke="white"/><circle r="9" fill="#fff"/></g>`).join("")}</g></g>`;
export const drawings = {
  infinitepay: identity,
  jim: globe,
  "eleva-finance": `<g transform="translate(186 390) skewY(-9)">${repeat(7, (i) => `<rect x="${i * 76}" width="55" height="560" y="${-[55, 130, 92, 164, 214, 184, 273][i]}" rx="23" fill="url(#glass)" stroke="url(#rim)" stroke-width="2"/>`)}</g>`,
  "node-zero": `<g transform="translate(450 255)">${repeat(7, (i) => `<g transform="translate(0 ${100 - i * 39})"><path d="M-218 0v21L0 112l218-91V0" fill="#151311" stroke="#ff5d00" stroke-width="2"/><path d="M-218 0L0 -90 218 0 0 90Z" fill="url(#glass)" stroke="url(#rim)" stroke-width="2"/><path d="M-196 19l46 19" stroke="#ff5900" stroke-width="5"/></g>`)}</g>`,
  orbit: `<g transform="translate(450 244) rotate(-22)">${repeat(8, (i) => `<ellipse rx="${125 + i * 32}" ry="${80 + i * 12}" fill="none" stroke="#fff" opacity=".8"/>`)}<circle r="134" fill="url(#orb)" stroke="white"/><circle cx="237" cy="-110" r="27" fill="url(#glass)" stroke="white"/></g>`,
};
export const cover = (key) =>
  key === "jp-os"
    ? '<img src="/onda.webp" alt="">'
    : `<img src="/covers/${key}.svg" alt="" width="900" height="486">`;
export const svg = (key) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 486">${common(["infinitepay", "node-zero", "orbit"].includes(key))}${drawings[key]}</svg>`;
