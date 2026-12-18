import { useEffect } from "react";

// Bend only the background sampled around the rounded perimeter, never the text.
function lens(width: number, height: number, radius = height / 2) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const map = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const dx = x - Math.min(width - radius, Math.max(radius, x)),
        dy = y - Math.min(height - radius, Math.max(radius, y));
      const distance = Math.hypot(dx, dy) || 1;
      const depth = Math.max(0, radius - distance);
      const strength =
        120 * Math.pow(Math.max(0, 1 - depth / Math.min(radius, 13)), 2);
      map.data.set(
        [
          128 - (strength * dx) / distance,
          128 - (strength * dy) / distance,
          0,
          255,
        ],
        4 * (y * width + x),
      );
    }
  ctx.putImageData(map, 0, 0);
  return canvas.toDataURL();
}
export function useGlass() {
  useEffect(() => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText =
      "position:absolute;width:0;height:0;pointer-events:none";
    document.body.append(svg);
    const cleanups = Array.from(
      document.querySelectorAll<HTMLElement>("nav,.tools,.status,.cta,.card"),
    ).map((el, i) => {
      const id = "lens-" + i;
      const filter = document.createElementNS(svg.namespaceURI, "filter");
      filter.id = id;
      svg.append(filter);
      const observer = new ResizeObserver(() => {
        const width = el.offsetWidth,
          height = el.offsetHeight;
        const card = el.classList.contains("card");
        if (!height || !width || (!card && (width < height || height > 100))) {
          el.style.removeProperty("--lens");
          return;
        }
        filter.innerHTML =
          '<feImage href="' +
          lens(
            width,
            height,
            card ? parseFloat(getComputedStyle(el).borderRadius) : undefined,
          ) +
          '" x="0" y="0" width="' +
          width +
          '" height="' +
          height +
          '" result="curve"/><feDisplacementMap in="SourceGraphic" in2="curve" scale="24" xChannelSelector="R" yChannelSelector="G"/>';
        if ("chrome" in window)
          el.style.setProperty("--lens", "url(#" + id + ")");
      });
      observer.observe(el);
      function shine(e: PointerEvent) {
        const r = el.getBoundingClientRect();
        if (el.classList.contains("card"))
          el.style.setProperty("--shine-y", e.clientY - r.top + "px");
        el.style.setProperty(
          "--shine",
          (100 * (e.clientX - r.left)) / r.width + "%",
        );
      }
      el.addEventListener("pointermove", shine);
      return () => {
        observer.disconnect();
        el.removeEventListener("pointermove", shine);
      };
    });
    return () => {
      cleanups.forEach((fn) => fn());
      svg.remove();
    };
  }, []);
}
