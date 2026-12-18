import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiCheck, FiDroplet, FiMoon, FiSun, FiX } from "react-icons/fi";
import { palettes } from "../data/palettes.js";
import { useAppearance } from "../lib/theme.js";

const swatchKeys = ["accent", "peach", "sky", "c4", "c5"];

/** Five colour dots plus the scheme's page colour, for previewing a palette. */
function Swatches({ vars }) {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      <span className="h-6 w-6 rounded-full border-2" style={{ background: vars.bg, borderColor: vars["line-strong"] }} />
      {swatchKeys.map((key) => (
        <span key={key} className="h-4 w-4 rounded-full border" style={{ background: vars[key], borderColor: vars["line-strong"] }} />
      ))}
    </span>
  );
}

/**
 * Floating "Colours" button (bottom-left) that opens a panel to try every
 * colour scheme in light or dark. The choice is saved on this device.
 * Hide it with SHOW_PALETTE_SWITCHER in src/data/palettes.js.
 */
function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const { theme, palette, setPalette, setTheme } = useAppearance();
  const panelRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (event) => {
      if (!panelRef.current?.contains(event.target) && !buttonRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const current = palettes.find((p) => p.id === palette);

  return (
    <div className="fixed bottom-5 left-5 z-[80]">
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id="palette-panel"
            role="dialog"
            aria-label="Colour scheme"
            className="card absolute bottom-16 left-0 w-[min(340px,calc(100vw-2.5rem))] p-4 shadow-[var(--shadow)]"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center justify-between">
              <p className="display text-xl">Colour scheme</p>
              <button type="button" onClick={() => setOpen(false)} className="icon-btn !h-8 !w-8" aria-label="Close colour schemes">
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div role="group" aria-label="Brightness" className="mt-3 grid grid-cols-2 gap-1 rounded-full border-2 border-line-strong p-1">
              {[
                { id: "light", label: "Light", Icon: FiSun },
                { id: "dark", label: "Dark", Icon: FiMoon },
              ].map((option) => {
                const Icon = option.Icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={theme === option.id}
                    onClick={() => setTheme(option.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-sm font-bold transition-colors ${
                      theme === option.id ? "bg-text text-bg" : "text-muted hover:text-text"
                    }`}
                  >
                    <Icon aria-hidden="true" /> {option.label}
                  </button>
                );
              })}
            </div>

            <ul className="mt-3 flex flex-col gap-1.5">
              {palettes.map((p) => {
                const selected = p.id === palette;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPalette(p.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition-colors ${
                        selected ? "border-line-strong bg-surface-2" : "border-transparent hover:bg-surface-2"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Swatches vars={p[theme]} />
                        <span className="font-bold">{p.name}</span>
                      </span>
                      {selected ? <FiCheck aria-hidden="true" className="text-accent" /> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-muted">Saved on this device. Pick a favourite, then set it as the default in src/data/palettes.js.</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="palette-panel"
        className="btn btn-accent !px-4 !py-3 shadow-[var(--shadow)]"
      >
        <FiDroplet aria-hidden="true" />
        <span>Colours</span>
        <span className="hidden text-xs font-medium opacity-80 sm:inline">· {current?.name}</span>
      </button>
    </div>
  );
}

export default PaletteSwitcher;
