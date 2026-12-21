import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ANIMATE_PROJECT_ART } from "../data/effects.js";

/**
 * Steps through a picture's little story, one step every `stepMs`, while
 * `ref` is on screen. With the effect switched off, or reduced motion, it
 * stays on `final`, a finished-looking frame.
 */
export function useArtLoop(ref, { steps, stepMs, final }) {
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  const live = ANIMATE_PROJECT_ART && !reduceMotion;
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!live || !inView) return undefined;
    const id = setInterval(() => setTick((n) => n + 1), stepMs);
    return () => clearInterval(id);
  }, [live, inView, stepMs]);

  return live ? tick % steps : final;
}
