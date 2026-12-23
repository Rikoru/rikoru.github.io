import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType } from "react";
import styles from "./Stack.module.css";
import { cx } from "./utils/cx";
import type { PolymorphicProps } from "./utils/polymorphic";

export const stackVariants = cva(styles.stack, {
  variants: {
    direction: { column: styles.column, row: styles.row },
    gap: {
      1: styles.gap1,
      2: styles.gap2,
      3: styles.gap3,
      4: styles.gap4,
      5: styles.gap5,
      6: styles.gap6,
    },
    align: {
      start: styles.alignStart,
      center: styles.alignCenter,
      end: styles.alignEnd,
      stretch: styles.alignStretch,
    },
    wrap: { true: styles.wrap, false: undefined },
  },
  defaultVariants: { direction: "column", gap: 3 },
});

export type StackVariants = VariantProps<typeof stackVariants>;

export type StackProps<E extends ElementType = "div"> = PolymorphicProps<
  E,
  StackVariants
>;

/**
 * Lays out children in a column (or row) with token-based spacing.
 *
 * @example
 * <Stack as="ul" direction="row" gap={2} wrap>…</Stack>
 */
export function Stack<E extends ElementType = "div">({
  as,
  direction,
  gap,
  align,
  wrap,
  className,
  ...rest
}: StackProps<E>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cx(stackVariants({ direction, gap, align, wrap }), className)}
      {...rest}
    />
  );
}
