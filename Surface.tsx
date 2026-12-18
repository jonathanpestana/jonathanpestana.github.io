import { memo } from "react";
import { Vaso } from "vaso";

export const Surface = memo<{ card?: boolean; tab?: boolean; panel?: boolean }>(
  function Surface({ card = false, tab = false, panel = false }) {
    const radius = card || panel ? 28 : 999;
    return (
      <div className="surface" aria-hidden="true">
        <Vaso
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            borderRadius: radius,
            pointerEvents: "none",
            background: "var(--tint)",
          }}
          radius={radius === 28 ? radius : undefined}
          depth={card ? 1.35 : 1.9}
          blur={tab ? 0.6 : 3}
          specular={0.84}
          light="pointer"
          dispersion={card ? false : 0.65}
        >
          <div style={{ width: "100%", height: "100%" }} />
        </Vaso>
      </div>
    );
  },
);
