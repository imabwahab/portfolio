import { useEffect, useRef } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useArtLoop } from "../../lib/artLoop.js";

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
        initial={false}
        animate={{ strokeDashoffset: c * (1 - value) }}
        transition={{ duration: value ? 1 : 0.3, ease }}
      />
      <text x="32" y="37" textAnchor="middle" className="mono" style={{ fill: "var(--text)", fontSize: 14 }}>
        {value ? Math.round(value * 100) : "–"}
      </text>
    </svg>
  );
}

/** A number that counts up to `to` (or back to 0) when `to` changes. */
function CountUp({ to, format }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, format);
  useEffect(() => {
    const controls = animate(mv, to, { duration: to ? 1.1 : 0.3, ease });
    return () => controls.stop();
  }, [mv, to]);
  return <motion.span>{text}</motion.span>;
}

/*
 * atlas: accounts connect one by one, the net position counts up and its
 * line draws, then the scenario maps take turns updating.
 *   0 empty   1-3 accounts connect   4 net position   5-8 maps   9 pause
 */
function AtlasArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 10, stepMs: 900, final: 5 });
  const accounts = ["Bank", "KiwiSaver", "Mortgage"];
  const maps = [
    ["Property equity", "+$31k", "+$38k"],
    ["Cashflow", "+$590/mo", "+$640/mo"],
    ["KiwiSaver at 65", "$271k", "$284k"],
    ["Refix ready", "Apr", "Mar"],
  ];
  const ready = step >= 4;
  const busy = step >= 5 && step <= 8 ? step - 5 : -1;
  const line = "M0 52 C 25 49, 35 44, 55 41 S 90 36, 110 28 S 150 22, 165 15 S 190 9, 200 6";
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="atlas · Home base" accent={accent}>
        <Panel label="Net position" className="col-span-2">
          <p className="display text-lg leading-none">
            <CountUp to={ready ? 412 : 0} format={(v) => (v < 1 ? "$–" : `$${Math.round(v)}k`)} />
          </p>
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="mt-1 h-full min-h-0 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="atlas-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: accent, stopOpacity: 0.35 }} />
                <stop offset="100%" style={{ stopColor: accent, stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <motion.path
              d={`${line} L 200 60 L 0 60 Z`}
              fill="url(#atlas-fill)"
              initial={false}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 0.6, delay: ready ? 0.5 : 0 }}
            />
            <motion.path
              d={line}
              fill="none"
              style={{ stroke: accent }}
              strokeWidth="2"
              initial={false}
              animate={{ pathLength: ready ? 1 : 0, opacity: ready ? 1 : 0 }}
              transition={{ duration: ready ? 1.1 : 0.3, ease }}
            />
          </svg>
        </Panel>
        <Panel label="Connected">
          <ul className="flex flex-1 flex-col justify-around gap-1">
            {accounts.map((name, i) => {
              const on = step > i;
              return (
                <li key={name} className="flex items-center gap-1.5 text-[0.6rem]">
                  <motion.span
                    className="grid h-3 w-3 shrink-0 place-items-center rounded-full text-[0.45rem] font-bold text-[var(--on-accent)]"
                    initial={false}
                    animate={{ background: on ? accent : "var(--track-strong)", scale: on ? [1.4, 1] : 1 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {on ? "✓" : ""}
                  </motion.span>
                  <span className={`truncate transition-colors ${on ? "text-text" : "text-muted"}`}>{name}</span>
                </li>
              );
            })}
          </ul>
          <p className="mono text-[0.5rem] text-muted">{step >= 1 && step < 4 ? "Connecting…" : "Read-only"}</p>
        </Panel>
        <Panel label="Maps" className="col-span-3">
          <ul className="grid flex-1 grid-cols-2 gap-1.5">
            {maps.map(([name, before, after], i) => {
              const now = busy === i;
              const updated = ready && (busy < 0 ? step !== 4 : busy >= i);
              return (
                <li
                  key={name}
                  className="flex items-center justify-between gap-2 rounded-md border px-2 py-1 transition-colors duration-300"
                  style={{
                    borderColor: now ? accent : "var(--line)",
                    background: now ? `color-mix(in srgb, ${accent} 10%, transparent)` : "transparent",
                  }}
                >
                  <span className="truncate text-[0.6rem] text-muted">{name}</span>
                  <motion.span
                    key={updated ? "after" : "before"}
                    className="mono shrink-0 text-[0.6rem] text-text"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: ready ? 1 : 0.35, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    {updated ? after : before}
                  </motion.span>
                </li>
              );
            })}
          </ul>
        </Panel>
      </Window>
    </div>
  );
}

/*
 * Dialer: the call recording plays, the AI scores it, then the Secret
 * Shopper scorecard ticks off.
 *   0 ready   1-4 playing   5 AI score   6-9 scorecard   10-11 pause
 */
function DialerArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 12, stepMs: 800, final: 9 });
  const bars = [4, 9, 6, 12, 8, 14, 10, 5, 11, 16, 9, 13, 7, 15, 10, 6, 12, 8, 14, 9, 5, 11, 7, 13, 9, 6, 10, 4];
  const checks = [
    ["Greeting & intro", true],
    ["Needs discovery", true],
    ["Tour offered", true],
    ["Follow-up booked", false],
  ];
  const progress = Math.min(Math.max(step, 0), 4) / 4;
  const playing = step >= 1 && step <= 4;
  const played = Math.round(progress * bars.length);
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="Dialer · Call review" accent={accent}>
        <Panel label="Call recording" className="col-span-2">
          <div className="flex flex-1 items-center gap-2">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.55rem] text-white"
              style={{ background: accent }}
            >
              {playing ? "❚❚" : "▶"}
            </span>
            <div className="relative flex h-full flex-1 items-center gap-[2px]">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="block w-full origin-center rounded-full transition-colors duration-200"
                  style={{ height: `${h * 5}%`, background: i < played ? accent : "var(--track-strong)" }}
                  variants={grow}
                  custom={i * 0.3}
                />
              ))}
              <motion.span
                className="absolute inset-y-1 w-[2px] rounded-full bg-[var(--line-strong)]"
                initial={false}
                animate={{ left: `${progress * 100}%`, opacity: playing ? 1 : 0 }}
                transition={{ left: { duration: step === 0 ? 0 : 0.8, ease: "linear" }, opacity: { duration: 0.2 } }}
              />
            </div>
          </div>
        </Panel>
        <Panel label="AI score">
          <Ring accent={accent} value={step >= 5 ? 0.86 : 0} />
        </Panel>
        <Panel label="Secret Shopper scorecard" className="col-span-3">
          <ul className="grid flex-1 grid-cols-2 content-around gap-1.5">
            {checks.map(([name, ok], i) => {
              const done = step >= 6 + i;
              return (
                <li key={name} className="flex items-center gap-1.5 text-[0.6rem] text-muted">
                  <motion.span
                    className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[0.5rem] text-white"
                    initial={false}
                    animate={{ background: done && ok ? accent : "var(--track-strong)", scale: done ? [1.35, 1] : 1 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {done ? (ok ? "✓" : "–") : ""}
                  </motion.span>
                  <span className={`transition-colors ${done ? "text-text" : ""}`}>{name}</span>
                </li>
              );
            })}
          </ul>
        </Panel>
      </Window>
    </div>
  );
}

/*
 * RevOps: Stripe events stream in, an overdue invoice gets paid and its
 * aging bar shrinks, then the payment rolls up to the parent account.
 *   0 waiting   1-4 events   5 paid   6-7 roll-up   8-9 pause
 */
function RevOpsArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 10, stepMs: 900, final: 7 });
  const buckets = [
    ["Now", 0.9],
    ["1–30", 0.62],
    ["31–60", 0.44],
    ["61–90", 0.3],
    ["91–120", 0.2],
    ["120+", 0.12],
  ];
  const events = ["customer.updated", "charge.refunded", "invoice.created", "invoice.paid"];
  const seen = events.slice(0, Math.min(step, 4)).slice(-3).reverse();
  const paid = step >= 5;
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="RevOps · Accounts receivable" accent={accent}>
        <Panel label="AR aging" className="col-span-2">
          <div className="flex flex-1 items-end gap-1.5">
            {buckets.map(([name, v], i) => {
              const target = i === 3;
              return (
                <div key={name} className="relative flex h-full flex-1 flex-col items-center justify-end gap-1">
                  {target ? (
                    <span
                      className="mono absolute -top-0.5 rounded px-1 text-[0.45rem] transition-opacity duration-300"
                      style={{ background: accent, color: "var(--on-accent)", opacity: step >= 5 && step <= 8 ? 1 : 0 }}
                    >
                      Paid
                    </span>
                  ) : null}
                  <motion.span
                    className="block w-full origin-bottom rounded-t transition-[height] duration-700"
                    style={{ height: `${(target && paid ? 0.12 : v) * 100}%`, background: accent, opacity: 1 - i * 0.12 }}
                    variants={grow}
                    custom={i}
                  />
                  <span className="text-[0.5rem] text-muted">{name}</span>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel label="Stripe sync">
          <ul className="flex flex-1 flex-col justify-center gap-1.5">
            {seen.length ? null : <li className="mono text-[0.5rem] text-muted">Listening…</li>}
            <AnimatePresence initial={false} mode="popLayout">
              {seen.map((evt, i) => (
                <motion.li
                  key={evt}
                  layout
                  className="flex items-center gap-1 truncate text-[0.52rem]"
                  style={{ color: i === 0 ? "var(--text)" : "var(--muted)" }}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                  {evt}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Panel>
        <Panel label="Account hierarchy" className="col-span-3">
          <div className="flex flex-1 items-center justify-center gap-3">
            <motion.span
              className="flex items-center gap-1.5 rounded-md border px-2 py-1 text-[0.58rem]"
              style={{ borderColor: accent, color: accent }}
              variants={pop}
              custom={0}
            >
              Parent HQ
              <span className="mono text-[0.5rem] transition-opacity duration-300" style={{ opacity: step >= 7 ? 1 : 0 }}>
                +$1.8k
              </span>
            </motion.span>
            <svg viewBox="0 0 30 40" className="h-10 w-6 shrink-0" aria-hidden="true">
              <motion.path d="M0 20 H 12 M12 4 V 36 M12 4 H 30 M12 20 H 30 M12 36 H 30" style={{ stroke: accent }} strokeWidth="1.2" fill="none" variants={draw} />
            </svg>
            <div className="flex flex-col gap-1">
              {["Property A", "Property B", "Property C"].map((p, i) => {
                const on = i === 1 && step >= 6;
                return (
                  <motion.span
                    key={p}
                    className="rounded-md border px-2 py-0.5 text-[0.55rem] transition-colors duration-300"
                    style={on ? { borderColor: accent, color: accent } : { borderColor: "var(--line-strong)", color: "var(--muted)" }}
                    variants={pop}
                    custom={i + 1}
                  >
                    {p}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </Panel>
      </Window>
    </div>
  );
}

/*
 * SAMS: a patient searches, picks a specialty, books a free slot, and the
 * appointment moves from Pending to Accepted to Done.
 *   0 empty   1 search   2 specialty   3 slot picked   4 booked   5-7 status   8-9 pause
 */
function SamsArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 10, stepMs: 900, final: 7 });
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  // Slot states per time row: 0 free, 1 booked, 2 off (unavailable).
  const slots = [
    [0, 1, 0, 2, 0],
    [1, 0, 0, 0, 1],
    [0, 0, 1, 0, 2],
  ];
  const pick = 2; // Wednesday, first row
  const statuses = ["Pending", "Accepted", "Done"];
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="SAMS · Doctor schedule" accent={accent}>
        <Panel label="This week" className="col-span-2">
          <div className="grid flex-1 grid-cols-5 content-around gap-1">
            {days.map((d) => (
              <span key={d} className="text-center text-[0.5rem] text-muted">
                {d}
              </span>
            ))}
            {slots.flat().map((base, i) => {
              const state = i === pick && step >= 4 ? 1 : base;
              const picking = i === pick && step === 3;
              return (
                <motion.span
                  key={i}
                  className="h-4 rounded-[4px] border transition-[background-color,box-shadow,opacity] duration-300"
                  style={{
                    ...(state === 1
                      ? { background: accent, borderColor: accent }
                      : state === 2
                        ? { background: "var(--track)", borderColor: "transparent" }
                        : { borderColor: accent, opacity: picking ? 1 : 0.55 }),
                    boxShadow: picking ? `0 0 0 2px ${accent}` : "none",
                  }}
                  variants={pop}
                  custom={i * 0.35}
                />
              );
            })}
          </div>
        </Panel>
        <Panel label="Appointment">
          <ol className="relative flex flex-1 flex-col justify-around pl-3">
            <svg viewBox="0 0 4 60" preserveAspectRatio="none" className="absolute bottom-2 left-[3px] top-2 h-[calc(100%-1rem)] w-1" aria-hidden="true">
              <motion.path d="M2 0 V 60" style={{ stroke: accent }} strokeWidth="1.5" fill="none" variants={draw} />
            </svg>
            {statuses.map((s, i) => {
              const on = step >= 5 + i;
              return (
                <motion.li key={s} className="relative flex items-center gap-1.5 text-[0.55rem]" variants={pop} custom={i * 1.5}>
                  <span
                    className="absolute -left-3 h-2 w-2 rounded-full border transition-colors duration-300"
                    style={{ borderColor: accent, background: on ? accent : "var(--surface-solid)" }}
                  />
                  <span className={`transition-colors duration-300 ${on ? "text-text" : "text-muted"}`}>{s}</span>
                </motion.li>
              );
            })}
          </ol>
        </Panel>
        <Panel label="Find a doctor" className="col-span-3">
          <div className="flex flex-1 flex-col justify-around gap-1.5">
            <div className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1">
              <span className="text-[0.55rem] text-muted" aria-hidden="true">⌕</span>
              <span
                className="block h-1.5 rounded-full bg-[var(--track-strong)] transition-[width] duration-700"
                style={{ width: step >= 1 ? "40%" : "0%" }}
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {["Cardiology", "Dermatology", "Pediatrics", "Neurology"].map((s, i) => {
                const on = i === 0 && step >= 2;
                return (
                  <motion.span
                    key={s}
                    className="rounded-full border px-1.5 py-0.5 text-[0.5rem] transition-colors duration-300"
                    style={on ? { background: accent, borderColor: accent, color: "var(--surface-solid)" } : { borderColor: "var(--line)", color: "var(--muted)" }}
                    variants={pop}
                    custom={i + 1}
                  >
                    {s}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </Panel>
      </Window>
    </div>
  );
}

/*
 * Blog: a post is typed into the editor, Publish is pressed, and the new
 * post lands at the top of the list.
 *   0 empty   1-5 typing   6 publish   7 posted   8-11 pause
 */
function BlogArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 12, stepMs: 700, final: 9 });
  const lines = [0.95, 0.88, 0.92, 0.6];
  const fresh = ["Shipping a side project", "New"];
  const older = [
    ["Getting started with MERN", "React"],
    ["JWT auth, explained", "Node"],
    ["Modeling posts in MongoDB", "Database"],
  ];
  const posts = (step >= 7 ? [fresh, ...older] : older).slice(0, 3);
  const pressing = step === 6;
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="Blog · Write a post" accent={accent}>
        <Panel label="Editor" className="col-span-2">
          <div className="flex flex-1 flex-col justify-around gap-1">
            <span
              className="block h-2.5 rounded-full transition-[width] duration-500"
              style={{ width: step >= 1 ? "75%" : "0%", background: accent }}
            />
            {lines.map((w, i) => (
              <span
                key={i}
                className="block h-1.5 rounded-full bg-[var(--track-strong)] transition-[width] duration-500"
                style={{ width: step >= 2 + i ? `${w * 100}%` : "0%" }}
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
            <motion.span
              className="rounded-md border px-2 py-0.5 text-[0.5rem] font-bold transition-[background-color,color,transform] duration-200"
              style={{
                borderColor: "var(--line-strong)",
                background: pressing ? accent : "transparent",
                color: pressing ? "var(--on-accent)" : "var(--text)",
                transform: pressing ? "scale(0.92)" : "scale(1)",
              }}
              variants={pop}
              custom={3}
            >
              Publish
            </motion.span>
          </div>
        </Panel>
        <Panel label="Posts" className="col-span-3">
          <ul className="flex flex-1 flex-col justify-around gap-1">
            <AnimatePresence initial={false} mode="popLayout">
              {posts.map(([title, tag], i) => (
                <motion.li
                  key={title}
                  layout
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <span className="h-4 w-6 shrink-0 rounded-[4px]" style={{ background: accent, opacity: 0.25 + i * 0.2 }} />
                  <span className="flex-1 truncate text-[0.55rem]">{title}</span>
                  <span
                    className="rounded-full border px-1.5 text-[0.45rem]"
                    style={tag === "New" ? { borderColor: accent, color: accent } : { borderColor: "var(--line)", color: "var(--muted)" }}
                  >
                    {tag}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Panel>
      </Window>
    </div>
  );
}

/*
 * PR Reviewer: the reviewer scans the diff line by line, leaves notes, then
 * the running worktree finishes and the next one starts.
 *   0 idle   1-5 scan   3-5 notes   7 reviewed   8 next run   9-11 pause
 */
function PrReviewerArt({ accent }) {
  const ref = useRef(null);
  const step = useArtLoop(ref, { steps: 12, stepMs: 800, final: 9 });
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
  const ledger =
    step >= 8
      ? [
          ["7be02d4", "wt/review-42", "Reviewed"],
          ["c58e1a0", "wt/review-43", "Reviewed"],
          ["e91d7b2", "wt/review-44", "Running"],
        ]
      : [
          ["a1f9c3e", "wt/review-41", "Reviewed"],
          ["7be02d4", "wt/review-42", "Reviewed"],
          ["c58e1a0", "wt/review-43", step >= 7 ? "Reviewed" : "Running"],
        ];
  const scan = step >= 1 && step <= 5 ? step - 1 : -1;
  return (
    <div ref={ref} className="h-full w-full">
      <Window url="PR Reviewer · Review pass" accent={accent}>
        <Panel label="Diff" className="col-span-2">
          <div className="flex flex-1 flex-col justify-around gap-1">
            {diff.map(([kind, w], i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded-sm transition-colors duration-200"
                style={{ background: scan === i ? `color-mix(in srgb, ${accent} 14%, transparent)` : "transparent" }}
              >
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
            {notes.map(([mark, text], i) => {
              const shown = step >= 3 + i;
              return (
                <li
                  key={text}
                  className="flex items-center gap-1.5 text-[0.55rem] text-muted transition-[opacity,transform] duration-300"
                  style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateX(6px)" }}
                >
                  <span
                    className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[0.5rem] font-bold text-white"
                    style={{ background: mark === "✓" ? accent : "var(--track-strong)" }}
                  >
                    {mark}
                  </span>
                  <span className="truncate">{text}</span>
                </li>
              );
            })}
          </ul>
        </Panel>
        <Panel label="Worktree ledger" className="col-span-3">
          <ul className="flex flex-1 flex-col justify-around gap-1">
            <AnimatePresence initial={false} mode="popLayout">
              {ledger.map(([hash, tree, state]) => (
                <motion.li
                  key={hash}
                  layout
                  className="flex items-center gap-2 text-[0.52rem]"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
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
            </AnimatePresence>
          </ul>
        </Panel>
      </Window>
    </div>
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
