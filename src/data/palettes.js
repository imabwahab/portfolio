// Colour schemes for the site. Each has a light and a dark version.
// Slots: bg/surface* = page and cards, text/muted = type, line-strong = outlines,
// accent/peach/sky/c4/c5 = the five brand colours (used in that order for
// projects, services, stats…), on-* = readable text colour on top of each.
//
// Set SHOW_PALETTE_SWITCHER to false once you've chosen a scheme; set
// DEFAULT_PALETTE to the chosen id so every visitor sees it.

export const SHOW_PALETTE_SWITCHER = true;
export const DEFAULT_PALETTE = "retro";

export const palettes = [
  {
    id: "retro",
    name: "Retro",
    light: {
      bg: "#f4e9d8", surface: "#fbf3e6", "surface-solid": "#fff8ee", "surface-2": "#efe0c8",
      text: "#3b2a20", muted: "#6e5646", "line-strong": "#3b2a20",
      accent: "#c2410c", peach: "#d4912a", sky: "#2f6f68", c4: "#7a8a2e", c5: "#a8452b",
      "on-accent": "#fff7ed", "on-peach": "#3b2a20", "on-sky": "#f4e9d8", "on-c4": "#fff7ed", "on-c5": "#fff7ed",
    },
    dark: {
      bg: "#231a14", surface: "#2d221a", "surface-solid": "#33271e", "surface-2": "#3d2f24",
      text: "#f4e9d8", muted: "#c9b49c", "line-strong": "#f4e9d8",
      accent: "#f0743a", peach: "#e8a33d", sky: "#5fb3a8", c4: "#a3b54a", c5: "#e0704f",
      "on-accent": "#231a14", "on-peach": "#231a14", "on-sky": "#10201e", "on-c4": "#1c2208", "on-c5": "#231a14",
    },
  },
  {
    id: "sunset",
    name: "Sunset pop",
    light: {
      bg: "#fdece7", surface: "#fff4f0", "surface-solid": "#fffaf7", "surface-2": "#f9dcd3",
      text: "#2b1d3a", muted: "#6b5873", "line-strong": "#2b1d3a",
      accent: "#d6336c", peach: "#ff8f4a", sky: "#6741d9", c4: "#e8a400", c5: "#1f9e89",
      "on-accent": "#ffffff", "on-peach": "#2b1d3a", "on-sky": "#ffffff", "on-c4": "#2b1d3a", "on-c5": "#ffffff",
    },
    dark: {
      bg: "#1c1426", surface: "#251b31", "surface-solid": "#2c2139", "surface-2": "#372a46",
      text: "#fbe9f0", muted: "#c7b3cf", "line-strong": "#fbe9f0",
      accent: "#ff5c93", peach: "#ffa266", sky: "#9775fa", c4: "#ffc53d", c5: "#38d9a9",
      "on-accent": "#1c1426", "on-peach": "#1c1426", "on-sky": "#1c1426", "on-c4": "#1c1426", "on-c5": "#1c1426",
    },
  },
  {
    id: "forest",
    name: "Forest",
    light: {
      bg: "#ecedde", surface: "#f4f4ea", "surface-solid": "#fbfbf4", "surface-2": "#dfe2cc",
      text: "#1f2a1e", muted: "#56614f", "line-strong": "#1f2a1e",
      accent: "#2f6b3f", peach: "#d9a441", sky: "#b5532f", c4: "#4f7391", c5: "#8a5a3b",
      "on-accent": "#f4f4ea", "on-peach": "#1f2a1e", "on-sky": "#fbfbf4", "on-c4": "#ffffff", "on-c5": "#ffffff",
    },
    dark: {
      bg: "#151b14", surface: "#1c241b", "surface-solid": "#222c21", "surface-2": "#2c372a",
      text: "#ecedde", muted: "#b3bba5", "line-strong": "#ecedde",
      accent: "#6fbf73", peach: "#e9b85a", sky: "#e07a52", c4: "#8fb3d1", c5: "#c48a62",
      "on-accent": "#151b14", "on-peach": "#151b14", "on-sky": "#151b14", "on-c4": "#151b14", "on-c5": "#151b14",
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    light: {
      bg: "#eaf1f2", surface: "#f3f8f8", "surface-solid": "#fbfdfd", "surface-2": "#d6e4e6",
      text: "#14304a", muted: "#4c6378", "line-strong": "#14304a",
      accent: "#d9481f", peach: "#f4a261", sky: "#1f7f74", c4: "#3d5a80", c5: "#b8121e",
      "on-accent": "#ffffff", "on-peach": "#14304a", "on-sky": "#ffffff", "on-c4": "#ffffff", "on-c5": "#ffffff",
    },
    dark: {
      bg: "#0d1b2a", surface: "#13253a", "surface-solid": "#182d45", "surface-2": "#1f3852",
      text: "#e8f1f4", muted: "#a9bccb", "line-strong": "#e8f1f4",
      accent: "#ff7a50", peach: "#f6b47a", sky: "#4cc9b0", c4: "#8fb3e0", c5: "#ff6b6b",
      "on-accent": "#0d1b2a", "on-peach": "#0d1b2a", "on-sky": "#0d1b2a", "on-c4": "#0d1b2a", "on-c5": "#0d1b2a",
    },
  },
  {
    id: "ink",
    name: "Ink & red",
    light: {
      bg: "#f1efea", surface: "#f7f6f2", "surface-solid": "#ffffff", "surface-2": "#e4e1d9",
      text: "#141414", muted: "#5a5a5a", "line-strong": "#141414",
      accent: "#d42a24", peach: "#f2c14e", sky: "#141414", c4: "#2f5fd0", c5: "#6b6b6b",
      "on-accent": "#ffffff", "on-peach": "#141414", "on-sky": "#f1efea", "on-c4": "#ffffff", "on-c5": "#ffffff",
    },
    dark: {
      bg: "#111111", surface: "#181818", "surface-solid": "#1e1e1e", "surface-2": "#2a2a2a",
      text: "#f1efea", muted: "#b0ada6", "line-strong": "#f1efea",
      accent: "#ff4a3d", peach: "#f2c14e", sky: "#f1efea", c4: "#7aa2ff", c5: "#9a9a9a",
      "on-accent": "#111111", "on-peach": "#111111", "on-sky": "#111111", "on-c4": "#111111", "on-c5": "#111111",
    },
  },
  {
    id: "lavender",
    name: "Lavender",
    light: {
      bg: "#efeaf7", surface: "#f6f2fb", "surface-solid": "#fdfbff", "surface-2": "#e2daf0",
      text: "#2a2140", muted: "#625a78", "line-strong": "#2a2140",
      accent: "#6d4ad8", peach: "#f08a6c", sky: "#2f7f95", c4: "#d4a017", c5: "#b8366f",
      "on-accent": "#ffffff", "on-peach": "#2a2140", "on-sky": "#ffffff", "on-c4": "#2a2140", "on-c5": "#ffffff",
    },
    dark: {
      bg: "#17122a", surface: "#1f1936", "surface-solid": "#261f40", "surface-2": "#30284d",
      text: "#efeaf7", muted: "#bdb3d6", "line-strong": "#efeaf7",
      accent: "#a48bff", peach: "#ff9f80", sky: "#5fc3dc", c4: "#f0c040", c5: "#f06aa3",
      "on-accent": "#17122a", "on-peach": "#17122a", "on-sky": "#17122a", "on-c4": "#17122a", "on-c5": "#17122a",
    },
  },
];

export const paletteById = (id) => palettes.find((p) => p.id === id) ?? palettes.find((p) => p.id === DEFAULT_PALETTE);
