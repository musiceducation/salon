import BezierEasing from "bezier-easing";

/** Soft ease-out used for salon UI motion. Matches CSS cubic-bezier(0.22, 1, 0.36, 1). */
export const salonEaseOut = BezierEasing(0.22, 1, 0.36, 1);

/** Symmetric ease for view-mode and layout shifts. Matches CSS cubic-bezier(0.65, 0, 0.35, 1). */
export const salonEaseInOut = BezierEasing(0.65, 0, 0.35, 1);

export const salonEaseOutCss = "cubic-bezier(0.22, 1, 0.36, 1)";
export const salonEaseInOutCss = "cubic-bezier(0.65, 0, 0.35, 1)";

function sampledLinear(ease: (t: number) => number, steps = 24) {
  const points = Array.from({ length: steps }, (_, i) => ease(i / (steps - 1)).toFixed(4));
  return `linear(${points.join(",")})`;
}

/** CSS / NumberFlow timing built from the same Bézier curves. */
export const salonNumberFlowTiming = {
  duration: 640,
  easing: sampledLinear(salonEaseOut),
};

export const salonNumberFlowSpinTiming = {
  duration: 720,
  easing: sampledLinear(salonEaseInOut),
};
