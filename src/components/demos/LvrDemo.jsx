import { useId, useState } from "react";
import { motion } from "motion/react";

const nzd = new Intl.NumberFormat("en-NZ", { style: "currency", currency: "NZD", maximumFractionDigits: 0 });
const LIMIT = 0.8; // illustrative 80% LVR threshold

function Slider({ label, value, min, max, step, onChange }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <span className="font-mono text-sm tabular-nums">{nzd.format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--accent)]"
      />
    </div>
  );
}

/**
 * A tiny version of the equity maths behind MapMyMoney's dashboard: drag the
 * property value and loan balance to see loan-to-value ratio and usable equity.
 */
function LvrDemo() {
  const [value, setValue] = useState(950000);
  const [loan, setLoan] = useState(610000);
  const safeLoan = Math.min(loan, value);
  const lvr = value > 0 ? safeLoan / value : 0;
  const usable = Math.max(0, value * LIMIT - safeLoan);
  const over = lvr > LIMIT;

  const r = 52;
  const c = 2 * Math.PI * r;
  const color = over ? "#f59e0b" : "#10b981";

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
      <div className="flex flex-col gap-5">
        <Slider label="Property value" value={value} min={300000} max={2500000} step={10000} onChange={setValue} />
        <Slider label="Loan balance" value={loan} min={0} max={2500000} step={10000} onChange={setLoan} />
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-line bg-surface-solid p-4">
            <dt className="text-xs text-muted">Equity</dt>
            <dd className="display mt-1 text-2xl tabular-nums">{nzd.format(value - safeLoan)}</dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface-solid p-4">
            <dt className="text-xs text-muted">Usable equity (to 80% LVR)</dt>
            <dd className="display mt-1 text-2xl tabular-nums" style={{ color: usable > 0 ? "#10b981" : undefined }}>
              {nzd.format(usable)}
            </dd>
          </div>
        </dl>
        <p className="text-xs text-muted">Illustrative only — real lending limits depend on the lender and policy.</p>
      </div>

      <div className="relative mx-auto h-40 w-40" role="img" aria-label={`Loan-to-value ratio ${Math.round(lvr * 100)} percent`}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--track)" strokeWidth="10" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            animate={{ strokeDashoffset: c * (1 - Math.min(lvr, 1)) }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
          {/* 80% marker */}
          <line x1="60" y1="2" x2="60" y2="14" stroke="var(--muted)" strokeWidth="2" transform={`rotate(${LIMIT * 360} 60 60)`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="display text-3xl tabular-nums">{Math.round(lvr * 100)}%</span>
          <span className="text-xs text-muted">LVR</span>
          <span className="mt-1 text-[0.65rem] font-semibold" style={{ color }}>
            {over ? "Above 80%" : "Within 80%"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default LvrDemo;
