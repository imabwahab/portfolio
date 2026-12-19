import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCommand, FiMoon, FiSun } from "react-icons/fi";
import { lockScroll } from "../lib/smoothScroll.js";
import { useTheme } from "../lib/theme.js";
import ScrollLink from "./fx/ScrollLink.jsx";
import PaletteSwitcher from "./PaletteSwitcher.jsx";
import Logo from "./Logo.jsx";
import { SHOW_PALETTE_SWITCHER } from "../data/palettes.js";

// Show "Abdul Wahab" next to the logo (wide screens only). Off: the logo stands alone.
const SHOW_NAME_IN_NAV = false;

/** Floating glass pill: logo, primary links with sliding marker, palette, theme, CTA. */
function Nav({ links, allLinks, active, onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-4 z-[60] flex justify-center px-4 md:px-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: 0.1 }}
      >
        <div className="flex w-full max-w-[1136px] items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] rounded-full border-2 border-line-strong bg-surface-solid py-1.5 pl-4 pr-1.5">
          <ScrollLink
            to="top"
            onClick={() => setOpen(false)}
            aria-label="Abdul Wahab, back to top"
            className="group flex items-center gap-2.5 justify-self-start rounded-full py-0.5 pr-2"
          >
            <Logo className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
            {SHOW_NAME_IN_NAV ? <span className="display hidden text-2xl text-accent sm:inline">Abdul Wahab</span> : null}
          </ScrollLink>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center">
              {links.map((link) => {
                const isActive = active === link.to;
                return (
                  <li key={link.to} className="relative">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <ScrollLink
                      to={link.to}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-full px-3.5 py-2 text-sm font-bold uppercase tracking-[0.06em] transition-colors ${
                        isActive ? "text-[var(--on-accent)]" : "text-text hover:text-accent"
                      }`}
                    >
                      {link.name}
                    </ScrollLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 justify-self-end">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl or Cmd + K)"
              className="icon-btn !hidden !h-10 !w-10 sm:!inline-flex"
            >
              <FiCommand aria-hidden="true" />
            </button>
            {SHOW_PALETTE_SWITCHER ? <PaletteSwitcher /> : null}
            <button type="button" onClick={toggleTheme} aria-label={`Switch to ${nextTheme} theme`} className="icon-btn !h-10 !w-10">
              {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>
            <ScrollLink to="contact" className="btn btn-accent hidden !px-4 !py-2.5 text-sm sm:inline-flex">
              Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
            </ScrollLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="icon-btn !h-10 !w-10 md:!hidden"
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            className="fixed inset-0 z-[55] overflow-y-auto bg-bg px-6 pb-10 pt-28 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="grid grid-cols-2 gap-2">
              {allLinks.map((link, index) => (
                <motion.li key={link.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * index }}>
                  <ScrollLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`card block !rounded-2xl px-4 py-4 ${active === link.to ? "!bg-accent text-[var(--on-accent)]" : ""}`}
                  >
                    <span className="mono block text-muted">{String(index + 1).padStart(2, "0")}</span>
                    <span className="display mt-1 block text-xl">{link.name}</span>
                  </ScrollLink>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Nav;
