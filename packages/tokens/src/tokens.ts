/**
 * Design tokens: the single source of truth.
 *
 * `pnpm --filter @portfolio/tokens build` turns these into `tokens.css`.
 * Keys are camelCase here and become kebab-case custom properties
 * (`color.accentSoft` → `--color-accent-soft`).
 */

// A type alias (not an interface) so it fits `Record<string, string>`.
export type ColorTheme = {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  border: string;
  accent: string;
  accentSoft: string;
  focus: string;
};

export const color = {
  light: {
    bg: "#fbfaf8",
    surface: "#ffffff",
    fg: "#1f1d1a",
    muted: "#625d56",
    border: "#e6e1da",
    accent: "#a8385f",
    accentSoft: "#fbe9f0",
    focus: "#a8385f",
  },
  dark: {
    bg: "#151413",
    surface: "#1e1c1b",
    fg: "#f2efe9",
    muted: "#b0a99f",
    border: "#34302d",
    accent: "#f2a7c3",
    accentSoft: "#3a2430",
    focus: "#f2a7c3",
  },
} satisfies Record<"light" | "dark", ColorTheme>;

/** Theme-independent tokens, grouped by CSS custom property prefix. */
export const scales = {
  space: {
    1: "0.25rem",
    2: "0.5rem",
    3: "1rem",
    4: "2rem",
    5: "3rem",
    6: "5rem",
  },
  font: {
    sans: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  },
  text: {
    sm: "0.875rem",
    base: "1rem",
    lg: "1.25rem",
    xl: "1.75rem",
    "2xl": "clamp(2.25rem, 5vw + 1rem, 3.5rem)",
  },
  leading: {
    tight: "1.15",
    normal: "1.6",
  },
  radius: {
    1: "0.25rem",
    2: "0.5rem",
    pill: "999px",
  },
  shadow: {
    1: "0 1px 2px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.1)",
    2: "0 4px 12px rgb(0 0 0 / 0.08), 0 2px 4px rgb(0 0 0 / 0.06)",
  },
  // Motion: see the reduced-motion policy in packages/ui/CONTRIBUTING.md.
  duration: {
    fast: "120ms",
    normal: "200ms",
    slow: "320ms",
  },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    enter: "cubic-bezier(0, 0, 0, 1)",
    exit: "cubic-bezier(0.3, 0, 1, 1)",
  },
  "content-width": {
    "": "46rem",
  },
} satisfies Record<string, Record<string, string>>;

export type Scales = typeof scales;

/** What each motion token is for, shown in the docs and Storybook. */
export const motionUsage = {
  duration: {
    fast: "Hover and focus feedback: colour, underline",
    normal: "Small state changes: pressed, checked, a chevron turning",
    slow: "Larger surfaces appearing: a listbox, a disclosure opening",
  },
  easing: {
    standard: "Anything that changes in place",
    enter: "Things arriving: starts fast, settles slowly",
    exit: "Things leaving: starts slowly, ends fast",
  },
} satisfies {
  [G in "duration" | "easing"]: Record<keyof Scales[G], string>;
};
