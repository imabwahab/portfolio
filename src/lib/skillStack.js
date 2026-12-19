import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { stackLayers, usedIn } from "../data/skills.js";

// Each layer, with the projects that used each tool worked out once.
export const layers = stackLayers.map((layer) => ({
  ...layer,
  skills: layer.skills.map((skill) => ({ ...skill, projects: skill.everywhere ? [] : usedIn(skill) })),
}));

const joinNames = (names) => (names.length < 2 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

/** One line on where a tool was used. */
export function usage(skill) {
  if (skill.everywhere) return "Under every project on this page.";
  if (skill.projects.length) return `Used in ${joinNames(skill.projects)}.`;
  return "Part of my toolkit, outside the projects shown here.";
}

/*
 * A pretend request moving through the stack, one step at a time:
 *   0 the order button is pressed      3 the API answers
 *   1 the API checks it                4 the screen shows it worked
 *   2 the database stores it           5 a short pause, then again
 */
export const CYCLE = 6;
const layerAt = [0, 1, 2, 1, 0, -1];

/** Runs the cycle while `ref` is on screen. Reduced motion shows the finished state. */
export function useRequestCycle(ref, stepMs = 1200) {
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.2 });
  const [tick, setTick] = useState(CYCLE - 1);

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    const id = setInterval(() => setTick((n) => n + 1), stepMs);
    return () => clearInterval(id);
  }, [inView, reduceMotion, stepMs]);

  const t = reduceMotion ? 4 : tick % CYCLE;
  return { t, tick, order: 1042 + Math.floor(tick / CYCLE), active: layerAt[t] };
}
