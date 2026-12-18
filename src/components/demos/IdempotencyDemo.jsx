import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiRefreshCw, FiZap } from "react-icons/fi";

const PRICE = 49;

/** One simulated server: "naive" charges every request, "safe" honours the idempotency key. */
function ServerPanel({ title, subtitle, state, tone }) {
  const total = state.charges * PRICE;
  const duplicated = state.charges > state.purchases;
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface-solid p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
        <div className="text-right">
          <p className={`display text-3xl tabular-nums ${duplicated ? "text-red-500" : tone}`}>${total}</p>
          <p className="text-xs text-muted">
            {state.charges} charge{state.charges === 1 ? "" : "s"}
            {duplicated ? " · duplicate!" : ""}
          </p>
        </div>
      </div>
      <ol className="mt-3 flex min-h-[150px] flex-col gap-1 font-mono text-[0.7rem] leading-relaxed" aria-live="polite">
        <AnimatePresence initial={false}>
          {state.log.slice(-6).map((entry) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={`truncate rounded-md px-2 py-1 ${
                entry.kind === "dup"
                  ? "bg-red-500/10 text-red-500"
                  : entry.kind === "replay"
                    ? "bg-emerald-500/10 text-emerald-600"
                    : entry.kind === "warn"
                      ? "bg-amber-500/10 text-amber-600"
                      : "bg-surface-2 text-muted"
              }`}
            >
              {entry.text}
            </motion.li>
          ))}
        </AnimatePresence>
        {state.log.length === 0 ? <li className="px-2 py-1 text-muted">Waiting for a payment…</li> : null}
      </ol>
    </div>
  );
}

const empty = () => ({ charges: 0, purchases: 0, log: [], seen: {} });
let uid = 0;

/**
 * Simulates the retry-safe billing intake I built for RevOps: a flaky network
 * loses the first response, the client retries, and only the server that
 * honours the idempotency key avoids charging the customer twice.
 */
function IdempotencyDemo() {
  const [flaky, setFlaky] = useState(true);
  const [session, setSession] = useState(1);
  const [naive, setNaive] = useState(empty);
  const [safe, setSafe] = useState(empty);
  const [busy, setBusy] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const key = `idem_${String(session).padStart(3, "0")}`;
  const push = (setter, entry, update = (s) => s) =>
    setter((s) => update({ ...s, log: [...s.log, { id: ++uid, ...entry }] }));

  const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));

  const pay = () => {
    setBusy(true);
    const attempts = flaky ? 2 : 1;
    let t = 0;

    for (let i = 0; i < attempts; i += 1) {
      const label = i === 0 ? "POST /charge" : "POST /charge (retry)";
      later((t += 350), () => {
        // Naive server: every request is a new charge.
        setNaive((s) => {
          const n = s.charges + 1;
          const dup = Boolean(s.seen[key]); // this checkout was already charged
          const seen = { ...s.seen, [key]: s.seen[key] ?? n };
          return {
            ...s,
            charges: n,
            seen,
            purchases: Object.keys(seen).length,
            log: [...s.log, { id: ++uid, kind: dup ? "dup" : "ok", text: `${label} → 201 ch_${n} ($${PRICE})${dup ? " DUPLICATE" : ""}` }],
          };
        });
        // Safe server: same key → replay the stored result instead of charging.
        setSafe((s) => {
          const existing = s.seen[key];
          if (existing) {
            return { ...s, log: [...s.log, { id: ++uid, kind: "replay", text: `${label} [${key}] → 200 replay ch_${existing}` }] };
          }
          const n = s.charges + 1;
          const seen = { ...s.seen, [key]: n };
          return {
            ...s,
            charges: n,
            purchases: Object.keys(seen).length,
            seen,
            log: [...s.log, { id: ++uid, kind: "ok", text: `${label} [${key}] → 201 ch_${n} ($${PRICE})` }],
          };
        });
      });

      if (flaky && i === 0) {
        later((t += 450), () => {
          const warn = { kind: "warn", text: "⚠ response lost — client retries" };
          push(setNaive, warn);
          push(setSafe, warn);
        });
      }
    }
    later(t + 150, () => setBusy(false));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setNaive(empty());
    setSafe(empty());
    setSession(1);
    setBusy(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={pay} disabled={busy} className="btn btn-accent disabled:opacity-60">
          <FiZap aria-hidden="true" /> Pay ${PRICE}
        </button>
        <button type="button" onClick={() => setSession((s) => s + 1)} disabled={busy} className="btn btn-ghost !py-2.5 text-sm">
          New checkout
        </button>
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={flaky} onChange={(e) => setFlaky(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          Flaky network
        </label>
        <button type="button" onClick={reset} className="icon-btn !h-9 !w-9" aria-label="Reset demo">
          <FiRefreshCw aria-hidden="true" />
        </button>
      </div>
      <p className="text-xs text-muted">
        Checkout key: <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono">{key}</code> — try paying with “Flaky network” on, then
        double-clicking.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <ServerPanel title="Naive endpoint" subtitle="Charges on every request" state={naive} tone="text-text" />
        <ServerPanel title="Idempotent endpoint" subtitle="Same key → same result" state={safe} tone="text-emerald-600" />
      </div>
    </div>
  );
}

export default IdempotencyDemo;
