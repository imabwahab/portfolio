import { usage } from "../../lib/skillStack.js";

/*
 * Tool buttons. Pointing at, focusing or tapping one "picks" it, and
 * UsageLine then says where that tool was used. Colour comes from --layer.
 */

export function ToolChip({ skill, picked, onPick, hidden = false }) {
  const Icon = skill.icon;
  return (
    <button
      type="button"
      tabIndex={hidden ? -1 : undefined}
      onPointerEnter={() => onPick(skill.name)}
      onFocus={() => onPick(skill.name)}
      onClick={() => onPick(skill.name)}
      className={`chip shrink-0 !py-1.5 transition-[transform,box-shadow,border-color,color] duration-200 ${
        picked
          ? "-translate-x-0.5 -translate-y-0.5 !border-[var(--layer)] bg-surface-solid shadow-[3px_3px_0_0_var(--layer)]"
          : "chip-muted hover:text-text"
      }`}
    >
      <Icon aria-hidden="true" className="text-base" style={picked ? { color: "var(--layer)" } : undefined} />
      {skill.name}
    </button>
  );
}

/** Where the picked tool was used, or `placeholder` when none of `skills` is picked. */
export function UsageLine({ skills, active, placeholder = "", className = "" }) {
  const picked = skills.find((skill) => skill.name === active);
  return (
    <p aria-live="polite" className={`text-sm leading-snug text-muted ${className}`}>
      {picked ? (
        <>
          <span className="font-semibold text-text">{picked.name}:</span> {usage(picked)}
        </>
      ) : (
        placeholder
      )}
    </p>
  );
}
