import { useRef, useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { processSteps } from "../../data/services.js";
import ProcessArt from "../art/ProcessArt.jsx";
import { FadeIn, Section } from "./Section.jsx";

const count = processSteps.length;
const isWide = () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

// Step i lights up once the progress line has reached its number badge.
const stepsReached = (progress) => processSteps.filter((_, i) => progress >= i / count + 0.015).length;

function Process() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  // Wide screens: one row, so the line runs across while the row crosses the screen.
  // Narrow screens: a column, so each badge lights as it passes 70% down the screen.
  const [wide] = useState(isWide);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: wide ? ["start 0.85", "end 0.6"] : ["start 0.7", "end 0.7"],
  });

  const [reached, setReached] = useState(() => stepsReached(scrollYProgress.get()));
  const [played, setPlayed] = useState(reached);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = stepsReached(progress);
    setReached(next);
    setPlayed((most) => Math.max(most, next));
  });

  const lit = reduceMotion ? count : reached;
  const shown = reduceMotion ? count : played;

  return (
    <Section id="process" label="Process" title="How we'd work together." aside="Simple, transparent, and built around regular progress you can see.">
      <MotionConfig reducedMotion="user">
        <div ref={ref} className="relative">
          {/* Progress line: across the badges on wide screens, down them on narrow ones */}
          <div className="absolute inset-x-0 top-[1.3rem] hidden h-0.5 bg-[var(--track-strong)] lg:block" aria-hidden="true">
            <motion.div className="h-full origin-left bg-accent" style={{ scaleX: reduceMotion ? 1 : scrollYProgress }} />
          </div>
          <div className="absolute inset-y-0 left-[1.3rem] w-0.5 bg-[var(--track-strong)] lg:hidden" aria-hidden="true">
            <motion.div className="h-full origin-top bg-accent" style={{ scaleY: reduceMotion ? 1 : scrollYProgress }} />
          </div>

          <ol className="grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, i) => {
              const on = i < lit;
              return (
                <FadeIn as="li" key={step.title} delay={i * 0.08} className="relative flex gap-4 lg:flex-col lg:gap-0">
                  <motion.span
                    animate={{ scale: on ? [1, 1.2, 1] : 1 }}
                    transition={{ duration: 0.4 }}
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-line-strong font-mono text-sm font-bold transition-colors duration-300 ${
                      on ? "bg-accent text-[var(--on-accent)]" : "bg-bg text-accent"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <div
                    className={`card flex flex-1 flex-col p-5 transition-[transform,box-shadow,opacity,border-color] duration-500 lg:mt-4 ${
                      on ? "-translate-x-[3px] -translate-y-[3px] border-accent shadow-[var(--shadow)]" : "opacity-65"
                    }`}
                  >
                    <ProcessArt index={i} play={i < shown} />
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                    <div className="mt-auto pt-4">
                      <div className="border-t-2 border-dashed border-line pt-3">
                        <p className="mono !text-[0.6rem] text-muted">You get</p>
                        <p className="mt-1 text-sm font-semibold">{step.gets}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </ol>
        </div>
      </MotionConfig>
    </Section>
  );
}

export default Process;
