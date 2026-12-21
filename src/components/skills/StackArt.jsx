import { AnimatePresence, motion } from "motion/react";

/*
 * Small live pictures for each layer of the stack. The first three follow the
 * request cycle from lib/skillStack.js (t = step, order = order number).
 */

const ease = [0.2, 0.7, 0.2, 1];

function Panel({ label, className = "", children }) {
  return (
    <div aria-hidden="true" className={`flex h-full min-h-[9.5rem] flex-col rounded-xl border border-line bg-surface-2/60 p-3 ${className}`}>
      <p className="mono !text-[0.6rem] text-muted">{label}</p>
      <div className="mt-2 flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function Check({ className = "h-2.5 w-2.5" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.5 5 9l4.5-6" />
    </svg>
  );
}

export function InterfaceArt({ t, order }) {
  const sending = t <= 3;
  const done = t === 4;
  return (
    <Panel label="Checkout">
      <div className="flex items-center gap-3 rounded-lg border border-line bg-surface-solid p-2">
        <span className="h-8 w-8 shrink-0 rounded-md bg-peach/70" />
        <span className="flex-1 space-y-1.5">
          <span className="block h-1.5 w-3/4 rounded-full bg-[var(--track-strong)]" />
          <span className="block h-1.5 w-1/2 rounded-full bg-[var(--track)]" />
        </span>
        <span className="text-[0.7rem] font-bold">$48.00</span>
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <motion.span
          animate={{ scale: t === 0 ? 0.92 : 1 }}
          transition={{ duration: 0.2 }}
          className="inline-flex h-7 min-w-[6.5rem] items-center justify-center gap-1.5 rounded-full border-2 border-line-strong bg-accent px-3 text-[0.68rem] font-bold text-[var(--on-accent)]"
        >
          {sending ? (
            <>
              <span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Sending
            </>
          ) : (
            "Place order"
          )}
        </motion.span>
        <AnimatePresence>
          {done ? (
            <motion.span
              key={order}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="inline-flex items-center gap-1 rounded-full bg-c4 px-2 py-1 text-[0.62rem] font-bold text-[var(--on-c4)]"
            >
              <Check /> #{order} placed
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </Panel>
  );
}

const apiLines = [
  { text: "→ POST /orders", from: 1, delay: 0 },
  { text: "  auth ok", from: 1, delay: 0.25, ok: true },
  { text: "  validate ok", from: 1, delay: 0.5, ok: true },
  { text: "← 201 Created", from: 3, delay: 0, strong: true },
];

export function ApiArt({ t, order }) {
  const live = t >= 1 && t <= 4;
  return (
    <Panel label="API log">
      <div className="space-y-1 font-mono text-[0.65rem] leading-tight">
        {live ? (
          apiLines
            .filter((line) => t >= line.from)
            .map((line) => (
              <motion.p
                key={`${order}-${line.text}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: line.delay }}
                className={`whitespace-pre ${line.strong ? "font-bold text-c4" : line.ok ? "text-muted" : ""}`}
              >
                {line.text}
              </motion.p>
            ))
        ) : (
          <p className="text-muted">
            waiting for requests<span className="animate-pulse">_</span>
          </p>
        )}
      </div>
    </Panel>
  );
}

export function DataArt({ t, order }) {
  const ids = t >= 2 ? [order - 2, order - 1, order] : [order - 3, order - 2, order - 1];
  return (
    <Panel label="orders table">
      <div className="grid grid-cols-[3rem_1fr_3rem] gap-2 border-b border-line pb-1 font-mono text-[0.55rem] uppercase text-muted">
        <span>id</span>
        <span>customer</span>
        <span>status</span>
      </div>
      <ul className="mt-1 space-y-1">
        <AnimatePresence initial={false} mode="popLayout">
          {ids.map((id) => {
            const fresh = id === order && t >= 2 && t <= 3;
            return (
              <motion.li
                key={id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
                className={`grid grid-cols-[3rem_1fr_3rem] items-center gap-2 rounded-md px-1 py-1 font-mono text-[0.6rem] transition-colors duration-500 ${
                  fresh ? "bg-accent/15" : ""
                }`}
              >
                <span>#{id}</span>
                <span className="h-1.5 rounded-full bg-[var(--track-strong)]" />
                <span className={fresh ? "font-bold text-accent" : "text-muted"}>{fresh ? "new" : "paid"}</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </Panel>
  );
}

const deploySteps = [
  { text: "$ git push origin main" },
  { text: "build", ok: true },
  { text: "tests", ok: true },
  { text: "deployed · live", ok: true, strong: true },
];

/** Plays once, the first time it scrolls into view. */
export function DeployArt() {
  return (
    <Panel label="Deploy">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={{ show: { transition: { staggerChildren: 0.45, delayChildren: 0.2 } } }}
        className="space-y-1 font-mono text-[0.65rem] leading-tight"
      >
        {deploySteps.map((step) => (
          <motion.p
            key={step.text}
            variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } } }}
            className={`flex items-center gap-1.5 ${step.strong ? "font-bold text-c4" : ""}`}
          >
            {step.ok ? <Check className="h-2.5 w-2.5 text-c4" /> : null}
            {step.text}
            {step.strong ? <span className="animate-pulse text-text">_</span> : null}
          </motion.p>
        ))}
      </motion.div>
    </Panel>
  );
}

/** The live picture for layer `index` (0 interface, 1 API, 2 data, 3 deploy). */
export function LayerArt({ index, t, order }) {
  if (index === 0) return <InterfaceArt t={t} order={order} />;
  if (index === 1) return <ApiArt t={t} order={order} />;
  if (index === 2) return <DataArt t={t} order={order} />;
  return <DeployArt />;
}
