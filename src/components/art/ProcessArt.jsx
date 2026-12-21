import { motion } from "motion/react";

/*
 * Small animated pictures for the Process steps, in the same style as the
 * project mini-UIs. Each plays once when its step is first reached.
 */

const ease = [0.2, 0.7, 0.2, 1];

const pop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (delay = 0) => ({ opacity: 1, scale: 1, transition: { duration: 0.4, ease, delay } }),
};
const growX = {
  hidden: { scaleX: 0 },
  show: (delay = 0) => ({ scaleX: 1, transition: { duration: 0.6, ease, delay } }),
};

function Check({ className = "" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.5 5 9l4.5-6" />
    </svg>
  );
}

function DiscoverArt() {
  const bubbles = [
    { mine: false, width: "w-3/5", question: true },
    { mine: true, width: "w-2/5" },
    { mine: false, width: "w-1/2", question: true },
  ];
  return (
    <div className="flex flex-col gap-1.5">
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          custom={0.1 + i * 0.25}
          variants={pop}
          className={`flex h-4 items-center gap-1 rounded-full px-2 ${b.width} ${
            b.mine
              ? "origin-right self-end bg-accent text-[var(--on-accent)]"
              : "origin-left self-start border border-line bg-surface-solid text-text"
          }`}
        >
          <span className="h-1 flex-1 rounded-full bg-current opacity-30" />
          {b.question ? <span className="text-[0.6rem] font-bold leading-none text-accent">?</span> : null}
        </motion.div>
      ))}
    </div>
  );
}

function PlanArt() {
  return (
    <ul className="flex flex-col gap-1.5">
      {["Data model", "API", "Screens"].map((item, i) => (
        <li key={item} className="flex items-center gap-2 text-[0.65rem] font-medium">
          <span className="relative h-3.5 w-3.5 shrink-0 rounded-[4px] border-2 border-line-strong">
            <motion.span
              custom={0.15 + i * 0.3}
              variants={pop}
              className="absolute -inset-0.5 grid place-items-center rounded-[4px] bg-accent text-[var(--on-accent)]"
            >
              <Check className="h-2.5 w-2.5" />
            </motion.span>
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function BuildArt() {
  const lines = [
    ["72%", "var(--accent)"],
    ["48%", "var(--sky)"],
    ["60%", "var(--peach)"],
  ];
  return (
    <div className="flex flex-col gap-1.5">
      {lines.map(([width, color], i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className="w-2 font-mono text-[0.5rem] text-muted">{i + 1}</span>
          <motion.span custom={0.1 + i * 0.2} variants={growX} className="h-1.5 origin-left rounded-full" style={{ width, background: color }} />
        </div>
      ))}
      <div className="relative mt-1 flex items-center justify-between px-1">
        <span className="absolute inset-x-1 top-1/2 h-px bg-[var(--track-strong)]" />
        {[0, 1, 2, 3].map((i) => (
          <motion.span key={i} custom={0.7 + i * 0.15} variants={pop} className="relative h-2 w-2 rounded-full border border-line-strong bg-c4" />
        ))}
      </div>
    </div>
  );
}

function ShipArt() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-[0.6rem] font-semibold">
        <span>production</span>
        <span className="font-mono text-muted">v1.0</span>
      </div>
      <span className="h-2 overflow-hidden rounded-full bg-[var(--track)]">
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: "easeInOut", delay: 0.1 } } }}
          className="block h-full origin-left rounded-full bg-accent"
        />
      </span>
      <motion.span
        custom={1.25}
        variants={pop}
        className="inline-flex origin-left items-center gap-1 self-start rounded-full bg-c4 px-2 py-0.5 text-[0.6rem] font-bold text-[var(--on-c4)]"
      >
        <Check className="h-2.5 w-2.5" />
        Live
      </motion.span>
    </div>
  );
}

function Ticket({ id, children }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-line bg-surface-solid px-2 py-1">
      <span className="font-mono text-[0.55rem] text-muted">#{id}</span>
      <span className="h-1.5 flex-1 rounded-full bg-[var(--track-strong)]" />
      <span className="grid text-[0.55rem] font-bold uppercase">{children}</span>
    </div>
  );
}

const badge = "col-start-1 row-start-1 rounded-full px-1.5 py-px text-center";

function SupportArt() {
  return (
    <div className="flex flex-col gap-1.5">
      <Ticket id={41}>
        <span className={`${badge} bg-c4 text-[var(--on-c4)]`}>Fixed</span>
      </Ticket>
      <Ticket id={42}>
        <motion.span
          variants={{ hidden: { opacity: 1 }, show: { opacity: 0, transition: { delay: 0.8, duration: 0.2 } } }}
          className={`${badge} bg-peach text-[var(--on-peach)]`}
        >
          Open
        </motion.span>
        <motion.span custom={0.8} variants={pop} className={`${badge} bg-c4 text-[var(--on-c4)]`}>
          Fixed
        </motion.span>
      </Ticket>
    </div>
  );
}

const arts = [
  ["Kickoff call", DiscoverArt],
  ["Milestones", PlanArt],
  ["Commits", BuildArt],
  ["Deploy", ShipArt],
  ["Tickets", SupportArt],
];

/** The picture for step `index`; `play` starts its animation. */
function ProcessArt({ index, play }) {
  const [label, Art] = arts[index] ?? arts[0];
  return (
    <motion.div
      initial="hidden"
      animate={play ? "show" : "hidden"}
      aria-hidden="true"
      className="mb-4 flex h-24 flex-col rounded-lg border border-line bg-surface-2/60 p-2.5"
    >
      <p className="mono text-[0.55rem] text-muted">{label}</p>
      <div className="mt-1.5 flex min-h-0 flex-1 flex-col justify-center">
        <Art />
      </div>
    </motion.div>
  );
}

export default ProcessArt;
