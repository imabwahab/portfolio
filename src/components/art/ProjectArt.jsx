import { motion } from "motion/react";

/*
 * Illustrative product "mini-UIs", one per project. They depict each product's
 * core feature (no real data) and animate in when scrolled into view.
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

function AtlasArt({ accent }) {
  const accounts = ["Bank", "KiwiSaver", "Mortgage"];
  const maps = [
    ["Property equity", "+$38k"],
    ["Cashflow", "+$640/mo"],
    ["KiwiSaver at 65", "$284k"],
    ["Refix ready", "Mar"],
  ];
  return (
    <Window url="atlas · Home base" accent={accent}>
      <Panel label="Net position" className="col-span-2">
        <p className="display text-lg leading-none">$412k</p>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="mt-1 h-full min-h-0 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="atlas-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: accent, stopOpacity: 0.35 }} />
              <stop offset="100%" style={{ stopColor: accent, stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 52 C 25 49, 35 44, 55 41 S 90 36, 110 28 S 150 22, 165 15 S 190 9, 200 6 L 200 60 L 0 60 Z"
            fill="url(#atlas-fill)"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.8, duration: 0.8 } } }}
          />
          <motion.path
            d="M0 52 C 25 49, 35 44, 55 41 S 90 36, 110 28 S 150 22, 165 15 S 190 9, 200 6"
            fill="none"
            style={{ stroke: accent }}
            strokeWidth="2"
            variants={draw}
          />
        </svg>
      </Panel>
      <Panel label="Connected">
        <ul className="flex flex-1 flex-col justify-around gap-1">
          {accounts.map((name, i) => (
            <li key={name} className="flex items-center gap-1.5 text-[0.6rem]">
              <motion.span
                className="grid h-3 w-3 shrink-0 place-items-center rounded-full text-[0.45rem] font-bold text-[var(--on-accent)]"
                style={{ background: accent }}
                variants={pop}
                custom={i}
              >
                ✓
              </motion.span>
              <span className="truncate">{name}</span>
            </li>
          ))}
        </ul>
        <p className="mono text-[0.5rem] text-muted">Read-only</p>
      </Panel>
      <Panel label="Maps" className="col-span-3">
        <ul className="grid flex-1 grid-cols-2 gap-1.5">
          {maps.map(([name, value], i) => (
            <motion.li
              key={name}
              className="flex items-center justify-between gap-2 rounded-md border border-line px-2 py-1"
              style={i === 0 ? { borderColor: accent } : undefined}
              variants={pop}
              custom={i + 3}
            >
              <span className="truncate text-[0.6rem] text-muted">{name}</span>
              <span className="mono shrink-0 text-[0.6rem] text-text">{value}</span>
            </motion.li>
          ))}
        </ul>
      </Panel>
    </Window>
  );
}

function DialerArt({ accent }) {
  const bars = [4, 9, 6, 12, 8, 14, 10, 5, 11, 16, 9, 13, 7, 15, 10, 6, 12, 8, 14, 9, 5, 11, 7, 13, 9, 6, 10, 4];
  const checks = [
    ["Greeting & intro", true],
    ["Needs discovery", true],
    ["Tour offered", true],
    ["Follow-up booked", false],
  ];
  return (
    <Window url="Dialer · Call review" accent={accent}>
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

function SamsArt({ accent }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  // Slot states per time row: 0 free, 1 booked, 2 off (unavailable).
  const slots = [
    [0, 1, 0, 2, 0],
    [1, 0, 0, 0, 1],
    [0, 0, 1, 0, 2],
  ];
  const statuses = ["Pending", "Accepted", "Done"];
  return (
    <Window url="SAMS · Doctor schedule" accent={accent}>
      <Panel label="This week" className="col-span-2">
        <div className="grid flex-1 grid-cols-5 content-around gap-1">
          {days.map((d) => (
            <span key={d} className="text-center text-[0.5rem] text-muted">
              {d}
            </span>
          ))}
          {slots.flat().map((state, i) => (
            <motion.span
              key={i}
              className="h-4 rounded-[4px] border"
              style={
                state === 1
                  ? { background: accent, borderColor: accent }
                  : state === 2
                    ? { background: "var(--track)", borderColor: "transparent" }
                    : { borderColor: accent, opacity: 0.55 }
              }
              variants={pop}
              custom={i * 0.35}
            />
          ))}
        </div>
      </Panel>
      <Panel label="Appointment">
        <ol className="relative flex flex-1 flex-col justify-around pl-3">
          <svg viewBox="0 0 4 60" preserveAspectRatio="none" className="absolute bottom-2 left-[3px] top-2 h-[calc(100%-1rem)] w-1" aria-hidden="true">
            <motion.path d="M2 0 V 60" style={{ stroke: accent }} strokeWidth="1.5" fill="none" variants={draw} />
          </svg>
          {statuses.map((s, i) => (
            <motion.li key={s} className="relative flex items-center gap-1.5 text-[0.55rem] text-muted" variants={pop} custom={i * 1.5}>
              <span
                className="absolute -left-3 h-2 w-2 rounded-full border"
                style={{ borderColor: accent, background: i < 2 ? accent : "var(--surface-solid)" }}
              />
              {s}
            </motion.li>
          ))}
        </ol>
      </Panel>
      <Panel label="Find a doctor" className="col-span-3">
        <div className="flex flex-1 flex-col justify-around gap-1.5">
          <div className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1">
            <span className="text-[0.55rem] text-muted" aria-hidden="true">⌕</span>
            <motion.span className="block h-1.5 w-2/5 origin-left rounded-full bg-[var(--track-strong)]" variants={growX} />
          </div>
          <div className="flex flex-wrap gap-1">
            {["Cardiology", "Dermatology", "Pediatrics", "Neurology"].map((s, i) => (
              <motion.span
                key={s}
                className="rounded-full border px-1.5 py-0.5 text-[0.5rem]"
                style={i === 0 ? { background: accent, borderColor: accent, color: "var(--surface-solid)" } : { borderColor: "var(--line)", color: "var(--muted)" }}
                variants={pop}
                custom={i + 1}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </Panel>
    </Window>
  );
}

function BlogArt({ accent }) {
  const lines = [0.95, 0.88, 0.92, 0.6];
  const posts = [
    ["Getting started with MERN", "React"],
    ["JWT auth, explained", "Node"],
    ["Modeling posts in MongoDB", "Database"],
  ];
  return (
    <Window url="Blog · Write a post" accent={accent}>
      <Panel label="Editor" className="col-span-2">
        <div className="flex flex-1 flex-col justify-around gap-1">
          <motion.span className="block h-2.5 w-3/4 origin-left rounded-full" style={{ background: accent }} variants={growX} />
          {lines.map((w, i) => (
            <motion.span
              key={i}
              className="block h-1.5 origin-left rounded-full bg-[var(--track-strong)]"
              style={{ width: `${w * 100}%` }}
              variants={growX}
              custom={i + 1}
            />
          ))}
        </div>
      </Panel>
      <Panel label="Session">
        <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
          <motion.span
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm"
            style={{ borderColor: accent, color: accent }}
            variants={pop}
            custom={1}
            aria-hidden="true"
          >
            ⚿
          </motion.span>
          <motion.span className="mono rounded-md px-1.5 py-0.5 text-[0.5rem] text-white" style={{ background: accent }} variants={pop} custom={2}>
            JWT ✓
          </motion.span>
          <motion.span className="rounded-md border border-line-strong px-2 py-0.5 text-[0.5rem] font-bold" variants={pop} custom={3}>
            Publish
          </motion.span>
        </div>
      </Panel>
      <Panel label="Posts" className="col-span-3">
        <ul className="flex flex-1 flex-col justify-around gap-1">
          {posts.map(([title, tag], i) => (
            <motion.li key={title} className="flex items-center gap-2" variants={pop} custom={i + 2}>
              <span className="h-4 w-6 shrink-0 rounded-[4px]" style={{ background: accent, opacity: 0.25 + i * 0.2 }} />
              <span className="flex-1 truncate text-[0.55rem]">{title}</span>
              <span className="rounded-full border border-line px-1.5 text-[0.45rem] text-muted">{tag}</span>
            </motion.li>
          ))}
        </ul>
      </Panel>
    </Window>
  );
}

function PrReviewerArt({ accent }) {
  // Diff lines: [kind, width] where kind is " " context, "+" added, "-" removed.
  const diff = [
    [" ", 0.7],
    ["-", 0.55],
    ["+", 0.8],
    ["+", 0.62],
    [" ", 0.45],
  ];
  const notes = [
    ["!", "Null check"],
    ["✓", "Tests added"],
    ["?", "Rename var"],
  ];
  const ledger = [
    ["a1f9c3e", "wt/review-41", "Reviewed"],
    ["7be02d4", "wt/review-42", "Reviewed"],
    ["c58e1a0", "wt/review-43", "Running"],
  ];
  return (
    <Window url="PR Reviewer · Review pass" accent={accent}>
      <Panel label="Diff" className="col-span-2">
        <div className="flex flex-1 flex-col justify-around gap-1">
          {diff.map(([kind, w], i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span
                className="mono w-2.5 shrink-0 text-center text-[0.55rem]"
                style={{ color: kind === "+" ? accent : "var(--muted)" }}
              >
                {kind}
              </span>
              <motion.span
                className="block h-1.5 origin-left rounded-full"
                style={{
                  width: `${w * 100}%`,
                  background: kind === "+" ? accent : "var(--track-strong)",
                  opacity: kind === "-" ? 0.45 : 1,
                }}
                variants={growX}
                custom={i}
              />
            </div>
          ))}
        </div>
      </Panel>
      <Panel label="Review notes">
        <ul className="flex flex-1 flex-col justify-around gap-1">
          {notes.map(([mark, text], i) => (
            <motion.li key={text} className="flex items-center gap-1.5 text-[0.55rem] text-muted" variants={pop} custom={i + 2}>
              <span
                className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[0.5rem] font-bold text-white"
                style={{ background: mark === "✓" ? accent : "var(--track-strong)" }}
              >
                {mark}
              </span>
              <span className="truncate">{text}</span>
            </motion.li>
          ))}
        </ul>
      </Panel>
      <Panel label="Worktree ledger" className="col-span-3">
        <ul className="flex flex-1 flex-col justify-around gap-1">
          {ledger.map(([hash, tree, state], i) => (
            <motion.li key={hash} className="flex items-center gap-2 text-[0.52rem]" variants={pop} custom={i + 3}>
              <span className="mono" style={{ color: accent }}>
                {hash}
              </span>
              <span className="mono flex-1 truncate text-muted">{tree}</span>
              <span
                className="rounded-full border px-1.5"
                style={state === "Running" ? { borderColor: accent, color: accent } : { borderColor: "var(--line)", color: "var(--muted)" }}
              >
                {state === "Running" ? "● " : "✓ "}
                {state}
              </span>
            </motion.li>
          ))}
        </ul>
      </Panel>
    </Window>
  );
}

const artByName = {
  "PR Reviewer · Self-improving code review agent": PrReviewerArt,
  "atlas advice": AtlasArt,
  Dialer: DialerArt,
  "RevOps · Revenue Operations Platform": RevOpsArt,
  "SAMS · Smart Appointment Management System": SamsArt,
  "Blog Platform": BlogArt,
};

/** Returns the illustration for a project, or null if it has none. */
function ProjectArt({ project, accent }) {
  const Art = artByName[project.name];
  return Art ? <Art accent={accent} /> : null;
}

export default ProjectArt;
