import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { processSteps } from "../../data/services.js";
import { FadeIn, Section } from "./Section.jsx";

function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="process" label="Process" title="How we'd work together." aside="Simple, transparent, and built around regular progress you can see.">
      <div ref={ref} className="relative">
        {/* Progress line (desktop: horizontal across the steps) */}
        <div className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-line-strong lg:block" aria-hidden="true">
          <motion.div className="h-px origin-left bg-accent" style={{ scaleX: progress }} />
        </div>

        <ol className="grid gap-3 lg:grid-cols-5 lg:gap-4">
          {processSteps.map((step, i) => (
            <FadeIn as="li" key={step.title} delay={i * 0.08} className="relative">
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-bg font-mono text-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="card mt-4 p-5">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default Process;
