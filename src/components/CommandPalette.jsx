import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCornerDownLeft, FiDroplet, FiFileText, FiHash, FiLink, FiMoon, FiSearch } from "react-icons/fi";
import { palettes, SHOW_PALETTE_SWITCHER } from "../data/palettes.js";
import { setPalette, toggleTheme } from "../lib/theme.js";
import { sections } from "../data/navigation.js";
import { projectData } from "../data/projects.js";
import { contactData } from "../data/contact.js";
import { useCaseStudy } from "../lib/caseStudy.js";
import { lockScroll, scrollToId } from "../lib/smoothScroll.js";

/**
 * Ctrl/⌘ + K command palette: jump to sections, open case studies,
 * follow social links, copy the portfolio URL. Fully keyboard driven.
 */
function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const { open: openCase } = useCaseStudy();

  const commands = useMemo(
    () => [
      { group: "Go to", label: "Top", icon: FiHash, run: () => scrollToId("top") },
      ...sections.map((l) => ({ group: "Go to", label: l.name, icon: FiHash, run: () => scrollToId(l.to) })),
      ...projectData.map((p, i) => ({
        group: "Case studies",
        label: p.name.split(" · ")[0],
        hint: p.category,
        icon: FiFileText,
        run: () => openCase(i),
      })),
      ...contactData.socials.map((s) => ({
        group: "Links",
        label: s.name,
        icon: FiArrowUpRight,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
      ...(SHOW_PALETTE_SWITCHER
        ? palettes.map((p) => ({
            group: "Colour scheme",
            label: p.name,
            icon: FiDroplet,
            keepOpen: true,
            run: () => setPalette(p.id),
          }))
        : []),
      { group: "Actions", label: "Toggle light / dark", icon: FiMoon, keepOpen: true, run: () => toggleTheme() },
      {
        group: "Actions",
        label: "Copy portfolio link",
        icon: FiLink,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(window.location.href.split("#")[0]);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {
            /* clipboard unavailable */
          }
        },
      },
    ],
    [openCase],
  );

  const results = commands.filter((c) =>
    `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setCursor(0);
    lockScroll(true);
    const previouslyFocused = document.activeElement;
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      lockScroll(false);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const run = (command) => {
    if (!command) return;
    if (!command.keepOpen) onClose();
    // Let the palette close before scrolling / opening overlays.
    setTimeout(() => command.run(), command.keepOpen ? 0 : 60);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor((c) => (c + 1) % Math.max(results.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[cursor]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-bg/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="card w-full max-w-lg !bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <FiSearch aria-hidden="true" className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[cursor] ? `cmd-${cursor}` : undefined}
                className="h-14 flex-1 bg-transparent text-[0.95rem] text-text outline-none placeholder:text-muted"
              />
              <span className="kbd">Esc</span>
            </div>

            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {results.length === 0 ? <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li> : null}
              {results.map((command, i) => {
                const showGroup = command.group !== lastGroup;
                lastGroup = command.group;
                const Icon = command.icon;
                return (
                  <li key={`${command.group}-${command.label}`} role="presentation">
                    {showGroup ? <p className="mono px-3 pb-1.5 pt-3 text-[0.6rem] text-muted">{command.group}</p> : null}
                    <div
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === cursor}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => run(command)}
                      className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm ${
                        i === cursor ? "bg-surface-2 text-text" : "text-muted"
                      }`}
                    >
                      <Icon aria-hidden="true" className={i === cursor ? "text-accent" : ""} />
                      <span className="flex-1">
                        {command.label === "Copy portfolio link" && copied ? "Copied!" : command.label}
                      </span>
                      {command.hint ? <span className="mono text-[0.58rem]">{command.hint}</span> : null}
                      {i === cursor ? <FiCornerDownLeft aria-hidden="true" className="text-muted" /> : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <span className="kbd">↑</span>
                <span className="kbd">↓</span> navigate
              </span>
              <span className="flex items-center gap-1.5">
                <span className="kbd">↵</span> select
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default CommandPalette;
