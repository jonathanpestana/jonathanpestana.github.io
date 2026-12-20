// Closing signature: fine paths from the industrial drafting grid.
export function details() {
  const signature = document.getElementById("signature")!;
  for (let j = 0; j < 41; j++) {
    const r = j / 40;
    const arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    arc.setAttribute(
      "d",
      "M0 " +
        (236 - r * 28) +
        " C125 " +
        (400 - r * 102) +
        " 170 " +
        (9 + r * 310) +
        " 300 " +
        (21 + r * 181) +
        " S480 " +
        (344 - r * 190) +
        " 600 " +
        (160 - r * 93),
    );
    arc.setAttribute("pathLength", "1");
    arc.style.setProperty("--index", String(j));
    signature.appendChild(arc);
  }
  const visible = new IntersectionObserver(
    (entries) => {
      for (const item of entries)
        if (item.isIntersecting) {
          item.target.classList.add("entered");
          visible.unobserve(item.target);
        }
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".project,.timeline article,.facts,#signature")
    .forEach((el) => visible.observe(el));
}
