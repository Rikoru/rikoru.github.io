import type { ComponentPropsWithRef, ElementType } from "react";

/**
 * Props for a component that renders as `E` (via `as`) and adds its own
 * props `P`. The element's native props come through, minus any that `P`
 * redefines. `ref` is a normal prop in React 19 and is typed for `E`.
 */
export type PolymorphicProps<E extends ElementType, P = object> = P & {
  /** The element or component to render, for meaning (`h2`, `ul`, a router link). */
  as?: E;
} & Omit<ComponentPropsWithRef<E>, keyof P | "as">;
