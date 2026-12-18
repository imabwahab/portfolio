import { motion } from "motion/react";

/*
 * Illustrative product "mini-UIs" for client projects whose real screens are
 * private. They depict each product's core feature (no real data) and animate
 * in when scrolled into view.
 */

const ease = [0.2, 0.7, 0.2, 1];
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };

const grow = {
  hidden: { scaleY: 0 },
  show: (i = 0) => ({ scaleY: 1, transition: { duration: 0.8, ease, delay: 0.1 + i * 0.05 } }),
};
const growX = {
  hidden: { scaleX: 0 },
  show: (i = 0) => ({ scaleX: 1, transition: { duration: 0.9, ease, delay: 0.2 + i * 0.08 } }),
};
const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease } },
};
const pop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i = 0) => ({ opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: 0.3 + i * 0.1 } }),
};

function Window({ url, accent, children }) {
  return (
    <motion.div
      {...inView}
      className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 border-line-strong bg-surface-solid shadow-[var(--shadow)]"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
        <span className="mono ml-3 truncate rounded-md bg-surface-2 px-2 py-0.5 text-[0.6rem] text-muted">{url}</span>
        <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2 p-2.5">{children}</div>
    </motion.div>
  );
}

function Panel({ label, className = "", children }) {
  return (
    <div className={`flex min-h-0 flex-col rounded-lg border border-line bg-surface/80 p-2.5 ${className}`}>
      {label ? <p className="mono text-[0.55rem] text-muted">{label}</p> : null}
      <div className="mt-1.5 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function Ring({ accent, value }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="m-auto h-full max-h-20 w-full" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--track)" strokeWidth="7" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        style={{ stroke: accent }}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={c}
        transform="rotate(-90 32 32)"
        variants={{
          hidden: { strokeDashoffset: c },
          show: { strokeDashoffset: c * (1 - value), transition: { duration: 1.4, ease, delay: 0.3 } },
        }}
      />
    </svg>
  );
}

function MapMyMoneyArt({ accent }) {
  const goals = [
    ["First Home", 0.72],
    ["Invest", 0.48],
    ["KiwiSaver", 0.86],
    ["Retire", 0.34],
  ];
  return (
    <Window url="MapMyMoney · Equity dashboard" accent={accent}>
      <Panel label="Net equity" className="col-span-2">
        <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mm-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: accent, stopOpacity: 0.35 }} />
              <stop offset="100%" style={{ stopColor: accent, stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 70 C 25 66, 35 58, 55 55 S 90 48, 110 38 S 150 30, 165 20 S 190 12, 200 8 L 200 80 L 0 80 Z"
            fill="url(#mm-fill)"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.8, duration: 0.8 } } }}
          />
          <motion.path
            d="M0 70 C 25 66, 35 58, 55 55 S 90 48, 110 38 S 150 30, 165 20 S 190 12, 200 8"
            fill="none"
            style={{ stroke: accent }}
            strokeWidth="2"
            variants={draw}
          />
        </svg>
      </Panel>
      <Panel label="LVR">
        <Ring accent={accent} value={0.62} />
      </Panel>
      <Panel label="Goals" className="col-span-3">
        <ul className="flex flex-1 flex-col justify-around gap-1.5">
          {goals.map(([name, v], i) => (
            <li key={name} className="flex items-center gap-2">
              <span className="w-16 shrink-0 text-[0.6rem] text-muted">{name}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                <motion.span
                  className="block h-full origin-left rounded-full"
                  style={{ width: `${v * 100}%`, background: accent }}
                  variants={growX}
                  custom={i}
                />
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </Window>
  );
}

function FlairDialerArt({ accent }) {
  const bars = [4, 9, 6, 12, 8, 14, 10, 5, 11, 16, 9, 13, 7, 15, 10, 6, 12, 8, 14, 9, 5, 11, 7, 13, 9, 6, 10, 4];
  const checks = [
    ["Greeting & intro", true],
    ["Needs discovery", true],
    ["Tour offered", true],
    ["Follow-up booked", false],
  ];
  return (
    <Window url="Flair Dialer · Call review" accent={accent}>
      <Panel label="Call recording" className="col-span-2">
        <div className="flex flex-1 items-center gap-2">
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.55rem] text-white"
            style={{ background: accent }}
          >
            ▶
          </span>
          <div className="flex h-full flex-1 items-center gap-[2px]">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="block w-full origin-center rounded-full"
                style={{ height: `${h * 5}%`, background: i < 12 ? accent : "var(--track-strong)" }}
                variants={grow}
                custom={i * 0.3}
              />
            ))}
          </div>
        </div>
      </Panel>
      <Panel label="AI score">
        <Ring accent={accent} value={0.86} />
      </Panel>
      <Panel label="Secret Shopper scorecard" className="col-span-3">
        <ul className="grid flex-1 grid-cols-2 content-around gap-1.5">
          {checks.map(([name, ok], i) => (
            <motion.li key={name} className="flex items-center gap-1.5 text-[0.6rem] text-muted" variants={pop} custom={i}>
              <span
                className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[0.5rem] text-white"
                style={{ background: ok ? accent : "var(--track-strong)" }}
              >
                {ok ? "✓" : "–"}
              </span>
              {name}
            </motion.li>
          ))}
        </ul>
      </Panel>
    </Window>
  );
}

function RevOpsArt({ accent }) {
  const buckets = [
    ["Now", 0.9],
    ["1–30", 0.62],
    ["31–60", 0.44],
    ["61–90", 0.3],
    ["91–120", 0.2],
    ["120+", 0.12],
  ];
  return (
    <Window url="RevOps · Accounts receivable" accent={accent}>
      <Panel label="AR aging" className="col-span-2">
        <div className="flex flex-1 items-end gap-1.5">
          {buckets.map(([name, v], i) => (
            <div key={name} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <motion.span
                className="block w-full origin-bottom rounded-t"
                style={{ height: `${v * 100}%`, background: accent, opacity: 1 - i * 0.12 }}
                variants={grow}
                custom={i}
              />
              <span className="text-[0.5rem] text-muted">{name}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Panel label="Stripe sync">
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          {["invoice.paid", "charge.refunded", "customer.updated"].map((evt, i) => (
            <motion.p key={evt} className="flex items-center gap-1 truncate text-[0.52rem] text-muted" variants={pop} custom={i}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
              {evt}
            </motion.p>
          ))}
        </div>
      </Panel>
      <Panel label="Account hierarchy" className="col-span-3">
        <div className="flex flex-1 items-center justify-center gap-3">
          <motion.span
            className="rounded-md border px-2 py-1 text-[0.58rem]"
            style={{ borderColor: accent, color: accent }}
            variants={pop}
            custom={0}
          >
            Parent HQ
          </motion.span>
          <svg viewBox="0 0 30 40" className="h-10 w-6 shrink-0" aria-hidden="true">
            <motion.path d="M0 20 H 12 M12 4 V 36 M12 4 H 30 M12 20 H 30 M12 36 H 30" style={{ stroke: accent }} strokeWidth="1.2" fill="none" variants={draw} />
          </svg>
          <div className="flex flex-col gap-1">
            {["Property A", "Property B", "Property C"].map((p, i) => (
              <motion.span key={p} className="rounded-md border border-line-strong px-2 py-0.5 text-[0.55rem] text-muted" variants={pop} custom={i + 1}>
                {p}
              </motion.span>
            ))}
          </div>
        </div>
      </Panel>
    </Window>
  );
}

const artByName = {
  MapMyMoney: MapMyMoneyArt,
  "Flair Dialer": FlairDialerArt,
  "RevOps · Revenue Operations Platform": RevOpsArt,
};

/** Returns the illustration for a project, or null if it has none. */
function ProjectArt({ project, accent }) {
  const Art = artByName[project.name];
  return Art ? <Art accent={accent} /> : null;
}

export default ProjectArt;
