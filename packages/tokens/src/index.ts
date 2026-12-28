import { varName } from "./css.ts";
import { color, scales } from "./tokens.ts";

export { color, motionUsage, scales } from "./tokens.ts";
export type { ColorTheme, Scales } from "./tokens.ts";

type VarMap<T> = { readonly [K in keyof T]: string };

function refs<T extends Record<string | number, string>>(
  group: string,
  values: T,
): VarMap<T> {
  return Object.fromEntries(
    Object.keys(values).map((key) => [key, `var(${varName(group, key)})`]),
  ) as VarMap<T>;
}

/**
 * `var(--…)` references for use in TS (inline styles, charts).
 * Colors resolve to the active theme at runtime.
 */
export const vars = {
  color: refs("color", color.light),
  space: refs("space", scales.space),
  font: refs("font", scales.font),
  text: refs("text", scales.text),
  leading: refs("leading", scales.leading),
  radius: refs("radius", scales.radius),
  shadow: refs("shadow", scales.shadow),
  duration: refs("duration", scales.duration),
  easing: refs("easing", scales.easing),
} as const;
