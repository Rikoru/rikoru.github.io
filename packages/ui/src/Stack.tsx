import type { CSSProperties, ElementType, ReactNode } from "react";
import styles from "./Stack.module.css";

type Gap = 1 | 2 | 3 | 4;

export interface StackProps {
  as?: ElementType;
  gap?: Gap;
  children: ReactNode;
}

/** Vertical layout primitive. Placeholder for the phase 3 component set. */
export function Stack({
  as: Component = "div",
  gap = 3,
  children,
}: StackProps) {
  const style = { "--stack-gap": `var(--space-${gap})` } as CSSProperties;
  return (
    <Component className={styles.stack} style={style}>
      {children}
    </Component>
  );
}
