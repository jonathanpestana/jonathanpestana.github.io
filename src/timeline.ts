export const smooth = (t: number, a: number, b: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export function frame(t: number, w: number, h: number, mobile: boolean) {
  const move = smooth(t, mobile ? 0.048 : 0.012, 0.23),
    zoom = smooth(t, 0.688, 0.935);
  const spike = Math.sin(move * Math.PI);
  const start = mobile
    ? Math.min(h * 0.495, w * 1.15)
    : Math.min(h * 0.865, w * 0.575);
  const center = mobile
    ? Math.min(w * 0.845, h * 0.71)
    : Math.min(w * 0.465, h * 0.756);
  const end = mobile
    ? Math.min(h * 0.232, w * 0.59)
    : Math.min(h * 0.383, w * 0.244);
  const k =
    ((start / 1510) * (1 - move) + (center / 740) * move) * (1 - zoom) +
    (end / 740) * zoom;
  const x = w * (mobile ? 0.5 : 0.758 - 0.258 * move);
  const y =
    ((mobile ? 0.678 : 0.478) * h * (1 - move) +
      (h * (mobile ? 0.147 : 0.104) + 755 * k) * move) *
      (1 - zoom) +
    h * 0.5 * zoom;
  return {
    w,
    h,
    t,
    mobile,
    move,
    zoom,
    k,
    x,
    y,
    yaw: -0.68 * (1 - move) + spike * 0.45 + 0.12 * Math.sin(zoom * Math.PI),
    pitch: -0.38 * (1 - move),
    roll: -0.215 * (1 - move),
  };
}
export type Frame = ReturnType<typeof frame>;
