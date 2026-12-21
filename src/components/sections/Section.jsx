import { motion } from "motion/react";
import { sectionNumber } from "../../data/navigation.js";

/** Shared section shell: "No. 03" ticket label, big retro title, optional side note. */
export function Section({ id, label, title, aside, children, center = false }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-24 py-16 md:py-24">
      <div
        className={`mb-12 flex flex-wrap gap-x-10 gap-y-5 ${
          center ? "flex-col items-center text-center" : "items-end justify-between"
        }`}
      >
        <div className={center ? "flex flex-col items-center" : ""}>
          <p className="mono inline-flex items-center gap-2 rounded-full border-2 border-line-strong px-3.5 py-1.5">
            <span className="text-accent">No. {sectionNumber(id)}</span>
            <span aria-hidden="true">·</span>
            {label}
          </p>
          <h2 id={`${id}-title`} className="display mt-5 max-w-3xl text-[clamp(2.4rem,4.8vw,4rem)]">
            {title}
          </h2>
        </div>
        {aside ? <div className="max-w-sm text-lg leading-relaxed text-muted">{aside}</div> : null}
      </div>
      {children}
    </section>
  );
}

/** Fades content up the first time it scrolls into view. */
export function FadeIn({ as = "div", delay = 0, className = "", children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Renders text where *asterisk-wrapped* phrases are highlighted. */
export function Highlighted({ text }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") ? (
      <span key={i} className="hl">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}
