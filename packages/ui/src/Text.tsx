import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType } from "react";
import styles from "./Text.module.css";
import { cx } from "./utils/cx";
import type { PolymorphicProps } from "./utils/polymorphic";

export const textVariants = cva(styles.text, {
  variants: {
    size: {
      sm: styles.sm,
      base: styles.base,
      lg: styles.lg,
      xl: styles.xl,
      "2xl": styles.xxl,
    },
    weight: {
      regular: styles.regular,
      medium: styles.medium,
      semibold: styles.semibold,
      bold: styles.bold,
    },
    tone: {
      default: styles.toneDefault,
      muted: styles.toneMuted,
      accent: styles.toneAccent,
    },
    leading: { tight: styles.leadingTight, normal: styles.leadingNormal },
    mono: { true: styles.mono, false: undefined },
  },
  compoundVariants: [
    // Display sizes read better with tight leading unless told otherwise.
    { size: ["xl", "2xl"], className: styles.leadingTight },
  ],
  defaultVariants: { size: "base", weight: "regular", tone: "default" },
});

export type TextVariants = VariantProps<typeof textVariants>;

export type TextProps<E extends ElementType = "p"> = PolymorphicProps<
  E,
  TextVariants
>;

/**
 * Typography primitive. Pick the element for meaning with `as` and the look
 * with variants, so a visually small heading is still an `h2`.
 *
 * @example
 * <Text as="h2" size="xl" weight="bold">Selected work</Text>
 */
export function Text<E extends ElementType = "p">({
  as,
  size,
  weight,
  tone,
  leading,
  mono,
  className,
  ...rest
}: TextProps<E>) {
  const Component: ElementType = as ?? "p";
  return (
    <Component
      className={cx(
        textVariants({ size, weight, tone, leading, mono }),
        className,
      )}
      {...rest}
    />
  );
}
