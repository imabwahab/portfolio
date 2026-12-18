import { useSyncExternalStore } from "react";
import { DEFAULT_PALETTE, paletteById } from "../data/palettes.js";

/*
 * Appearance store: light/dark theme + colour scheme, shared by every
 * component that reads or changes it (menu bar, palette switcher, command
 * palette). index.html applies the saved values before first paint.
 */

const listeners = new Set();
const root = () => document.documentElement;

function readInitial() {
  let palette = DEFAULT_PALETTE;
  try {
    palette = localStorage.getItem("palette") || DEFAULT_PALETTE;
  } catch {
    /* storage unavailable */
  }
  return {
    theme: root().getAttribute("data-theme") === "dark" ? "dark" : "light",
    palette: paletteById(palette).id,
  };
}

let state = typeof document === "undefined" ? { theme: "light", palette: DEFAULT_PALETTE } : readInitial();

/** Write the current scheme's variables onto <html>; optionally remember the choice. */
function apply(persist) {
  const vars = paletteById(state.palette)[state.theme];
  const el = root();
  el.setAttribute("data-theme", state.theme);
  el.setAttribute("data-palette", state.palette);
  Object.entries(vars).forEach(([key, value]) => el.style.setProperty(`--${key}`, value));
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", vars.bg);
  try {
    localStorage.setItem("appearance-vars", JSON.stringify(vars));
    if (persist) {
      localStorage.setItem("theme", state.theme);
      localStorage.setItem("palette", state.palette);
    }
  } catch {
    /* storage unavailable */
  }
}

if (typeof document !== "undefined") apply(false);

function update(patch) {
  state = { ...state, ...patch };
  apply(true);
  listeners.forEach((listener) => listener());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => state;

export const setPalette = (palette) => update({ palette });
export const setTheme = (theme) => update({ theme });
export const toggleTheme = () => update({ theme: state.theme === "dark" ? "light" : "dark" });

/** { theme, palette } plus setters. */
export function useAppearance() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  return { ...snapshot, setPalette, setTheme, toggleTheme };
}

/** Back-compat: [theme, toggleTheme]. */
export function useTheme() {
  const { theme } = useAppearance();
  return [theme, toggleTheme];
}
