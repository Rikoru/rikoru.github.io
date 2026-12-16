/**
 * Design tokens. Phase 3 expands these and generates `tokens.css` from them;
 * for now the CSS file is the source of truth and this maps names to variables.
 */
export const tokens = {
  color: {
    bg: "var(--color-bg)",
    surface: "var(--color-surface)",
    fg: "var(--color-fg)",
    muted: "var(--color-muted)",
    border: "var(--color-border)",
    accent: "var(--color-accent)",
    accentSoft: "var(--color-accent-soft)",
    focus: "var(--color-focus)",
  },
  space: {
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
    5: "var(--space-5)",
    6: "var(--space-6)",
  },
} as const;

export type Tokens = typeof tokens;
