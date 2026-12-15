/**
 * Design tokens. Phase 3 expands these and generates `tokens.css` from them;
 * for now the CSS file is the source of truth for the scaffold.
 */
export const tokens = {
  color: {
    bg: "var(--color-bg)",
    fg: "var(--color-fg)",
    muted: "var(--color-muted)",
    accent: "var(--color-accent)",
  },
  space: {
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
  },
  font: {
    sans: "var(--font-sans)",
  },
  radius: {
    2: "var(--radius-2)",
  },
} as const;

export type Tokens = typeof tokens;
